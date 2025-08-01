// Define the Review interface
export interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export async function fetchGoogleReviews(): Promise<Review[]> {
  // Mock reviews data
  const reviews: Review[] = [
    {
      name: "Michael Thompson",
      rating: 5,
      text: "Outstanding service! They diagnosed and fixed my car's issue quickly. Very reasonable prices and honest service. The team really knows their stuff.",
      date: "2 days ago"
    },
    {
      name: "Emily Rodriguez",
      rating: 5,
      text: "I've been coming to Trinco for years and they never disappoint. Professional, reliable, and always transparent about what needs to be done. Highly recommend!",
      date: "1 week ago"
    },
    {
      name: "David Chen",
      rating: 5,
      text: "The best auto repair shop I've ever been to. Fair prices, excellent communication, and quality work. The waiting area is comfortable and clean too!",
      date: "2 weeks ago"
    }
  ];

  return Promise.resolve(reviews);
}