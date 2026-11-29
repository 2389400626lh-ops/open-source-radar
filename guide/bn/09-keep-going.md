# 9. এগিয়ে চলুন

একটি merged pull request দারুণ শুরু। কিন্তু দক্ষতা আর সুনাম আসলে তৈরি হয় তখন, যখন আপনি কোনো একটি প্রজেক্টের নিয়মিত মুখ হয়ে ওঠেন।

## ছড়িয়ে নয়, গভীরে যান

কোনো প্রজেক্টে প্রথম contribution করার পর সেখানেই আরেকটি করুন। দ্বিতীয় pull request অনেক দ্রুত হয়, কারণ setup, test, নিয়মকানুন আর মানুষগুলোকে আপনি ততদিনে চেনেন। পঞ্চমটির সময় maintainer-রা আপনার নাম চিনে ফেলেন এবং দ্রুত review করেন।

আপনি যে নিয়মিত হয়ে উঠছেন, তার কিছু লক্ষণ:

- আপনার জানা অংশ নিয়ে issue-তে maintainer-রা আপনাকে mention করেন।
- নতুন issue আপনি triage করতে পারেন: reproduce করা, label লাগানো, duplicate চিহ্নিত করা।
- অন্য contributor-রা আপনাকে প্রশ্ন করেন।

## ধাপে ধাপে contribution বাড়ান

একটি স্বাভাবিক অগ্রগতির ক্রম:

1. **Bug fix ও docs**: যেগুলোর পরিধি স্পষ্ট।
2. **Test** লেখা, যেসব জায়গায় test নেই, এবং নতুন issue-র **triage**।
3. **ছোট feature**, যেগুলো নিয়ে maintainer-রা আগেই কোনো issue-তে একমত হয়েছেন।
4. অন্যদের pull request-এর **review**। আগে maintainer-দের জিজ্ঞেস করে নিন, বাইরের লোকের review তাঁরা চান কি না।
5. **বড় কাজ**: design proposal, refactor, release। কোড লেখার আগে এগুলো নিয়ে আলোচনা করুন।

## যেসব programme টাকা দেয় বা mentor করে

এগুলো সময়ের সাথে বদলায়, তাই বর্তমান তারিখ আর যোগ্যতার শর্তের জন্য প্রতিটি programme-এর সাইট দেখে নিন:

- [Google Summer of Code](https://summerofcode.withgoogle.com): open source সংগঠনগুলোর সাথে গ্রীষ্মকালীন paid ও mentored প্রজেক্ট।
- [Outreachy](https://www.outreachy.org): প্রযুক্তি খাতে যে গোষ্ঠীগুলোর প্রতিনিধিত্ব কম, তাদের জন্য paid internship।
- [LFX Mentorship](https://mentorship.lfx.linuxfoundation.org): Linux Foundation ও CNCF-এর প্রজেক্টে mentored কাজ।
- [GitHub Sponsors](https://github.com/sponsors): প্রতিষ্ঠিত হয়ে উঠলে কিছু maintainer ও contributor sponsorship পান।
- অনেক foundation ও কোম্পানি নিজেদের programme বা bounty চালায়; প্রজেক্টের README-তে সাধারণত তার লিংক থাকে।

## নিজের কাজ তুলে ধরুন

- আপনার সেরা contribution-গুলো GitHub profile-এ pin করুন, অথবা profile README-তে তালিকা করে রাখুন।
- CV-তে শুধু profile নয়, নির্দিষ্ট merged pull request-এর লিংক দিন। যেমন: "Fixed an infinite loop in the login prompt (owner/project#1234)"।
- যা শিখলেন তা নিয়ে লিখুন। কোনো আসল প্রজেক্টের আসল সমস্যা debug করার অভিজ্ঞতা নিয়ে ছোট একটি লেখা পড়তে বেশ ভালো লাগে।

## নিজের প্রজেক্ট শুরু করা

নিজে কিছু publish করলে, যেসব জিনিস অন্য প্রজেক্টে আপনাকে স্বাগত জানিয়েছিল, সেগুলো এবার আপনাকেই দিতে হবে: setup-এর ধাপসহ একটি README, একটি `CONTRIBUTING.md`, একটি license, নতুনদের জন্য issue label, এবং প্রথম যাঁরা আসবেন তাঁদের দ্রুত ও সদয় সাড়া।

## Burnout এড়িয়ে চলুন

- যতটা আপনার জন্য টেকসই, ততটাই contribute করুন। কেউ টাকা না দিলে open source কোনো চাকরি নয়।
- যে issue শেষ করতে পারছেন না, সেখান থেকে নিজের নাম সরিয়ে নেওয়া ঠিক আছে। শুধু issue-তে সেটা জানিয়ে দিন।
- বিরতি নেওয়াও ঠিক আছে।

## Checklist

- [ ] আমি এমন একটি প্রজেক্ট বেছে নিয়েছি, যেখানে নিয়মিত হয়ে উঠব।
- [ ] লিংকসহ আমার merged contribution-এর একটি তালিকা আছে।
- [ ] আমি জানি কোন কোন mentorship বা paid programme-এ আবেদন করতে পারি।

[গাইড সূচিপত্রে](README.md) ফিরে যান · পরবর্তী issue খুঁজুন [issue index](../../issues/README.md)-এ।

পরের অধ্যায়: [Codebase পড়া](10-reading-a-codebase.md)
