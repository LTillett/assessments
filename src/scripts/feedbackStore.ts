import data from '../tools/leaderboard/feedbackData.json';

export interface FeedbackItem {
  id: string;
  title: string;
  description: string;
  votes: number;
  createdAt: string;
}


// Provided for you: simple synchronous read/write helpers around the JSON
// file. You don't need to change this file, but you're welcome to if it
// helps your implementation.

export function readAll(): FeedbackItem[] {
  return data.sort((a, b) => b.votes - a.votes);
}

export function writeAll(items: FeedbackItem[]): void {
  const newData = JSON.stringify({ feedback: items }, null, 2);
}
