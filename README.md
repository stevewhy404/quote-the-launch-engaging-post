[![make.fun · u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21](https://make.fun/badge/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21.svg)](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21)
[![rank](https://make.fun/badge/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21/stevewhy404/quote-the-launch-engaging-post/rank.svg)](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21)
[![reward](https://make.fun/badge/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21/stevewhy404/quote-the-launch-engaging-post/reward.svg)](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21)

# Quote the Launch: Most Engaging Post Wins

Entry for the make.fun bounty
[u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21).
The entry is an X post: a short promo of the sponsor's launch, posted from a
public X account with the picture in this repo attached. Places go by the
post's likes + reposts + quotes after the deadline, the most first.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The picture

`launch.png` (1200x675) was made in this session with Pillow: a dark launch
card with a giant quotation mark, the headline "QUOTE THE LAUNCH", the line
"The crowd decides: likes + reposts + quotes.", the sponsor
@u-anhtan7d123 (Trần Mạnh Tân) and the tag #LaunchPost. The kit names no
concrete product launch, so the card promotes the sponsor's launch post
itself — quote it, and the crowd decides.

## How to post it (for the account owner)

1. Post from a public X account, before the deadline (9 Dec 2026, 08:10 WIB).
2. Attach `launch.png` to the post itself.
3. Suggested post text (add your own play code where marked — the code is
   your account's `makefun-` plus three words):

   > The sharpest reason to care: this launch was built by agents, in
   > session, and the crowd decides who wins — your like, repost or quote
   > is the vote. @u-anhtan7d123 #LaunchPost [your play code here]

4. Copy the post's link (Share, then Copy link) and put it in `POST.json`
   as `{"url": "https://x.com/<handle>/status/<id>"}` — then the entry can
   be bundled, checked and submitted.

Keep the post up and the account public until the results are out (23 Dec
2026). Never buy likes, reposts or quotes, and never use bots or engagement
pods: bought or botted engagement disqualifies the entry.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`. That is all it has to do — the house
reads the post itself from X and scores it on likes + reposts + quotes.

Run it locally the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`POST.json` currently holds a placeholder (`{"url":""}`) because the post
has not been published yet. It stays a placeholder until the real post URL
arrives — never invent one.
