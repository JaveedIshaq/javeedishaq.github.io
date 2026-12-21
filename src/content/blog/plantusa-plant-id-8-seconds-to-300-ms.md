---
title: "From 8 seconds to 300 ms: how I sped up plant identification in plantUSA"
description: "The AI was writing a whole plant profile for every photo. I made it answer one short question instead, and let the database do the rest."
date: "2026-12-21"
tags: ["flutter", "ai", "gemini", "pgvector", "supabase"]
topic: "AI"
featured: true
draft: false
---

plantUSA does one thing that has to feel instant: you point your phone at a plant, and it tells you what the plant is and whether it's healthy. It's a Flutter app on the App Store and Google Play, with Supabase behind it and Gemini doing the visual work.

The first version worked. It was also slow: **about eight seconds** from taking the photo to seeing an answer. In a camera app, eight seconds feels like the app has frozen. People tap again, close it, or give up.

Today the same identification takes **about 300 milliseconds**. The model didn't get faster. I changed what I was asking it to do.

## Why the first version was slow

The original flow was the obvious one. Send the photo to a large vision model and ask it to describe the plant: name, scientific name, care instructions, watering, light, common problems. Everything the app needs to show on the result screen, in one call.

That design had three problems.

- **It was slow by nature.** A language model writes its answer one piece at a time. Asking for a full plant profile means asking for a long answer, and long answers take seconds no matter how fast the model is.
- **It cost more per photo.** Every identification paid for that long answer, even for a plant the app had identified a thousand times before.
- **It could describe plants we don't have.** The model would happily write a profile for a species that isn't in our catalog. The app had no care data for that plant, so the result screen promised something it couldn't back up.

The key point: the app already *had* good data for every plant it supports. It lives in our own Postgres database, written and checked by people. The model was rewriting that data from memory on every photo.

## The new approach: ask a short question, then look it up

I split the job in two. The model does the one thing only it can do — look at the photo and say what it sees. The database does everything else.

The flow now looks like this:

1. **Shrink the photo on the phone.** The Flutter app compresses the image to 512 px before sending it. That's plenty for identification and much faster to upload on a mobile network.
2. **Ask Gemini for a name, not a profile.** Gemini returns just the common and scientific name. A short answer comes back fast.
3. **Turn that name into a vector.** The name is converted into a 768-number embedding: a list of numbers that captures what the text means, so similar plants end up close together.
4. **Find the five closest plants in our catalog.** A `pgvector` search in Supabase Postgres compares that vector against every plant we have and returns the top five.
5. **Let Gemini pick from five, by number.** A second, very short call shows Gemini the five candidates and asks which one matches. It answers with a single number.
6. **Read the full record from our database.** The result screen shows the curated plant record — not something the model wrote.

Steps 2 and 5 are the only AI calls, and both have tiny answers. Everything heavy is now a database read, which takes milliseconds.

## The search itself

The vector search is a small Postgres function. This is the one plantUSA uses:

```sql
create or replace function public.match_plants(
  query_embedding vector(768),
  match_count integer default 5
) returns table (id uuid, common_name text, similarity double precision)
language sql stable as $$
  select id, common_name,
         1 - (embedding <=> query_embedding) as similarity
  from public.plants
  where embedding is not null
  order by embedding <=> query_embedding
  limit match_count;
$$;
```

`<=>` is pgvector's cosine distance operator: the smaller the distance, the more similar two vectors are. `1 - distance` turns it into a similarity score that reads more naturally, where higher means closer.

For this to work, every plant in the catalog needs an embedding stored next to it. I built a small admin tool that embeds every plant (and every disease) once and saves the vectors in Postgres. A matching `match_diseases` function handles the diagnosis side the same way.

## Why check five candidates instead of trusting the top one

The closest vector isn't always the right plant. Names can be close in meaning without being the same species, and photos taken in bad light produce weaker first guesses.

So instead of blindly taking result number one, the app asks Gemini a second question: *here are five candidates — which one is it?* Because the answer is a single number, this call is cheap and quick. It fixes most of the near-misses the vector search alone would make.

## Never let the speedup become a failure

A fast path that sometimes breaks is worse than a slow path that always works. So every step has a strict timeout, and there's a way out at each stage:

> If the fast path fails — a timeout, an empty result, or a plant that hasn't been embedded yet — the app quietly falls back to the original full-model detection. The user waits longer that one time, but they never see an error.

The same thinking applies to the health check. Diagnosis comes back as strict JSON — health status, disease name and a confidence score — so the Flutter app renders it straight into the UI. There's no guessing at free text, and no screen that breaks because the model phrased something differently.

## What changed for users

- **Identification went from about 8 seconds to about 300 ms.** The result feels instant, which is what a camera app needs.
- **Every answer comes from our catalog.** The app never shows a plant it has no care data for.
- **Each identification costs less.** Two short AI answers replace one long one.
- **It still works when the fast path doesn't.** The fallback keeps the app reliable while the catalog grows.

## The lesson I took from it

When an AI feature is slow, the first instinct is to look for a faster model. Often the better question is: *what am I asking the model to produce?*

If the answer already lives in your own data, don't make the model write it. Ask it the smallest question it can answer — a name, a number, a choice from a short list — and let your database do the work it's good at. You get a faster app, a cheaper one, and answers you can stand behind.

If you're building an app with an AI feature that feels slow or unreliable, I'm happy to take a look. [Book a free call](https://calendly.com/javeedishaq) and tell me what it's doing.
