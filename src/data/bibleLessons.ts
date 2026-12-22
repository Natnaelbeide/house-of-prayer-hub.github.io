export type Lesson = {
  title: string;
  date: string;
  ages?: string;
  scripture: string;
  summary: string;
  application: string;
  encouragement?: string;
  memoryVerse: string;
  memoryVerseRef: string;
  takeaway: string;
  closing?: string;
};

/** Sunday School lessons, newest first. */
export const lessons: Lesson[] = [
  {
    title: "The Greatest Gift of All \u2014 Jesus Christ",
    date: "Sunday, December 20, 2026",
    scripture: "Luke 2:1–20; John 3:16–17",
    summary:
      "This week in Sunday School, our children learned about the true meaning of Christmas and the greatest gift God has given humanity \u2014 His Son, Jesus Christ.",
    application:
      "Through the story of Jesus' birth, the children explored God's unconditional love, the importance of humility, and the gift of salvation. They learned that Christmas is more than receiving presents and celebrating traditions; it is a celebration of God's love, grace, and the hope of eternal life through Jesus Christ.",
    encouragement:
      "The children were encouraged to express their gratitude to God by demonstrating kindness, generosity, compassion, and love toward others.",
    memoryVerse:
      "\u201CFor God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.\u201D",
    memoryVerseRef: "John 3:16",
    takeaway:
      "The greatest gift of Christmas is Jesus Christ. Let us celebrate His birth by growing in faith, living in His love, and sharing His goodness with others.",
    closing:
      "Merry Christmas! May the love, peace, and joy of our Lord Jesus Christ fill our hearts, homes, and families.",
  },
  {
    title: "What Are You Planting in Your Heart?",
    date: "Sunday, October 25, 2026",
    scripture: "Galatians 6:7–10",
    summary:
      "This week in Sunday School, our children learned from the Apostle Paul's teaching about sowing and reaping. Just as seeds grow into plants, our daily choices, words, and actions influence our character and spiritual growth.",
    application:
      "The children explored how planting good spiritual seeds, such as love, kindness, patience, honesty, and faith, can help them grow closer to God. They also learned the importance of making wise decisions, reading God's Word, praying, and remaining faithful even when spiritual growth takes time.",
    memoryVerse:
      "\u201CA man reaps what he sows.\u201D",
    memoryVerseRef: "Galatians 6:7",
    takeaway:
      "The choices we make today shape who we become tomorrow. Plant seeds of love, kindness, and faith, and let God guide your spiritual growth.",
  },
  {
    title: "Trusting God's Timing",
    date: "Sunday, October 18, 2026",
    scripture: "John 11:1–44",
    summary:
      "This week in Sunday School, our children learned about patience, faith, and trusting God's timing through the story of Jesus raising Lazarus from the dead.",
    application:
      "The students discovered that even when God does not answer our prayers immediately or in the way we expect, His love and care for us never change. Through the example of Mary and Martha, they learned the importance of remaining faithful, praying, and trusting God's wisdom during difficult times.",
    memoryVerse:
      "\u201CWait for the Lord; be strong and take heart and wait for the Lord.\u201D",
    memoryVerseRef: "Psalm 27:14",
    takeaway:
      "God's timing is not always our timing. Keep praying, remain patient, and trust Him even when you don't understand His plan.",
  },
  {
    title: "The Power of Forgiveness",
    date: "Sunday, October 11, 2026",
    scripture: "Genesis 45:1–15; Ephesians 4:32",
    summary:
      "This week in Sunday School, our children learned about the power of forgiveness through the story of Joseph and his brothers. Despite being betrayed and mistreated by his own brothers, Joseph chose to forgive them rather than seek revenge.",
    application:
      "The children learned that forgiveness does not mean forgetting the hurt, but choosing to let go of anger and allowing God to bring healing to our hearts. Through an interactive activity, they also discovered how our words and actions can affect others and why kindness, compassion, and forgiveness are important in our daily lives.",
    memoryVerse:
      "\u201CBe kind and compassionate to one another, forgiving each other, just as in Christ God forgave you.\u201D",
    memoryVerseRef: "Ephesians 4:32",
    takeaway:
      "Forgiveness is stronger than revenge. Just as God forgives us through Jesus Christ, we should learn to forgive others and show His love in our daily lives.",
  },
  {
    title: "Our Relationship with God and Jesus",
    date: "Sunday, October 4, 2026",
    scripture: "James 4:8",
    summary:
      "This week in Sunday School, our children learned what it means to have a personal relationship with God through Jesus Christ. We discussed how a relationship with God grows as we spend time with Him through prayer, reading His Word, trusting Him, obeying Him, and following Jesus in our daily lives.",
    application:
      "The students learned that God wants us not only to know about Him, but to know Him, love Him, and walk with Him every day. Just like any healthy relationship grows through communication and time together, our relationship with God grows when we consistently seek Him and allow His Word to guide our choices.",
    memoryVerse:
      "\u201CDraw near to God, and He will draw near to you.\u201D",
    memoryVerseRef: "James 4:8",
    takeaway:
      "Know God. Talk to God. Trust God. Follow Jesus. Grow closer to Him every day.",
  },
  {
    title: "Who Is Influencing You?",
    date: "Sunday, September 27, 2026",
    ages: "Ages 12–16",
    scripture: "Daniel 1:1–20",
    summary:
      "This week in Sunday School, our youth learned from the story of Daniel about the importance of standing firm in their faith and choosing their influences wisely. Even while surrounded by a culture that challenged his beliefs, Daniel remained committed to honoring God.",
    application:
      "The students were encouraged to think carefully about how friends, social media, entertainment, and other influences can affect their choices and relationship with God. They learned that they can love and respect everyone while still having the courage to make choices that honor God.",
    memoryVerse:
      "\u201CDo not be misled: \u2018Bad company corrupts good character.\u2019\u201D",
    memoryVerseRef: "1 Corinthians 15:33",
    takeaway:
      "Love everyone. Choose your closest influences wisely. Stand for God with courage and respect.",
  },
  {
    title: "Give Your Worries to Jesus",
    date: "Sunday, September 20, 2026",
    ages: "Ages 9–11",
    scripture: "Matthew 6:25–34",
    summary:
      "This week in Sunday School, our children learned that they do not have to carry their worries alone. Through Jesus' teaching about the birds and flowers, they discovered how deeply God cares for them and provides for their needs.",
    application:
      "The children were encouraged to turn their worries into prayer, trust God with things they cannot control, and remember that He is always with them.",
    memoryVerse:
      "\u201CCast all your anxiety on him because he cares for you.\u201D",
    memoryVerseRef: "1 Peter 5:7",
    takeaway:
      "Don't carry it—give it to God. When worry comes, pray and trust Him.",
  },
];
