export interface Quote {
  text: string;
  author: string;
  role: string;
}

export const STRATEGY_QUOTES: Quote[] = [
  {
    text: "The goal is to be so good they can't ignore you. But first, you have to be seen.",
    author: "Chris Do",
    role: "Founder of The Futur"
  },
  {
    text: "Marketing is no longer about the stuff that you make, but about the stories you tell.",
    author: "Seth Godin",
    role: "Author of This is Marketing"
  },
  {
    text: "If you confuse, you lose. People don't buy the best products; they buy the products they can understand the fastest.",
    author: "Donald Miller",
    role: "Author of Building a StoryBrand"
  },
  {
    text: "A brand is not what you say it is. It's what they say it is.",
    author: "Marty Neumeier",
    role: "Author of The Brand Gap"
  },
  {
    text: "Strategy is about making choices, trade-offs; it's about deliberately choosing to be different.",
    author: "Vusi Thembekwayo",
    role: "Global Business Speaker & Venture Capitalist"
  },
  {
    text: "People don't buy what you do; they buy why you do it. And what you do simply proves what you believe.",
    author: "Simon Sinek",
    role: "Author of Start With Why"
  },
  {
    text: "Attention is the only asset. If you don't have it, you have nothing.",
    author: "Gary Vaynerchuk",
    role: "CEO of VaynerMedia"
  },
  {
    text: "Your brand is what other people say about you when you're not in the room.",
    author: "Jeff Bezos",
    role: "Founder of Amazon"
  },
  {
    text: "The best way to predict the future is to create it.",
    author: "Peter Drucker",
    role: "Management Consultant"
  },
  {
    text: "Creativity is intelligence having fun.",
    author: "Albert Einstein",
    role: "Theoretical Physicist"
  },
  {
    text: "Good design is obvious. Great design is transparent.",
    author: "Joe Sparano",
    role: "Designer"
  },
  {
    text: "Content is king, but engagement is queen, and the lady rules the house!",
    author: "Mari Smith",
    role: "Social Media Expert"
  },
  {
    text: "The best marketing doesn't feel like marketing.",
    author: "Tom Fishburne",
    role: "Marketoonist"
  },
  {
    text: "Don't build links. Build relationships.",
    author: "Rand Fishkin",
    role: "Founder of Moz"
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
    role: "Co-founder of Apple"
  },
  {
    text: "Your most unhappy customers are your greatest source of learning.",
    author: "Bill Gates",
    role: "Co-founder of Microsoft"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    role: "Co-founder of Apple"
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    role: "Former UK Prime Minister"
  },
  {
    text: "The secret of change is to focus all of your energy, not on fighting the old, but on building the new.",
    author: "Socrates",
    role: "Philosopher"
  },
  {
    text: "Business has only two functions - marketing and innovation.",
    author: "Milan Kundera",
    role: "Writer"
  },
  {
    text: "The consumer is not a moron; she is your wife.",
    author: "David Ogilvy",
    role: "Father of Advertising"
  },
  {
    text: "On the average, five times as many people read the headline as read the body copy.",
    author: "David Ogilvy",
    role: "Father of Advertising"
  },
  {
    text: "The more informative your advertising, the more persuasive it will be.",
    author: "David Ogilvy",
    role: "Father of Advertising"
  },
  {
    text: "Stop selling. Start helping.",
    author: "Zig Ziglar",
    role: "Author & Speaker"
  },
  {
    text: "You will get all you want in life, if you help enough other people get what they want.",
    author: "Zig Ziglar",
    role: "Author & Speaker"
  },
  {
    text: "Every contact with a customer is an opportunity to build a brand.",
    author: "Scott Cook",
    role: "Founder of Intuit"
  },
  {
    text: "A brand for a company is like a reputation for a person. You earn reputation by trying to do hard things well.",
    author: "Jeff Bezos",
    role: "Founder of Amazon"
  },
  {
    text: "The most powerful person in the world is the storyteller.",
    author: "Steve Jobs",
    role: "Co-founder of Apple"
  },
  {
    text: "If you are not a brand, you are a commodity.",
    author: "Philip Kotler",
    role: "Marketing Professor"
  },
  {
    text: "The aim of marketing is to know and understand the customer so well the product or service fits him and sells itself.",
    author: "Peter Drucker",
    role: "Management Consultant"
  }
];

export const getRandomQuote = () => {
  return STRATEGY_QUOTES[Math.floor(Math.random() * STRATEGY_QUOTES.length)];
};
