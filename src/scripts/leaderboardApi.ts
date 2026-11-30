import type { FeedbackItem } from './leaderboardTypes';
import { v4 as uuidv4 } from 'uuid';
import { readAll, writeAll } from './feedbackStore';
export async function fetchFeedback(): Promise<FeedbackItem[]> {
  return readAll();
}

export async function createFeedback(title: string, description: string): Promise<FeedbackItem> {
  const newFeedback = {
    id: uuidv4(),
    title: title.trim().slice(0, 400),
    description: description.trim().slice(0, 400),
    votes: 0,
    createdAt: new Date().toDateString(),
  };
  const existingFeedback = readAll();
  existingFeedback.push(newFeedback);
  writeAll(existingFeedback);
  // if (!res.ok) throw new Error('Failed to create feedback');
  return readAll().find((feedbackItem) => feedbackItem.id === newFeedback.id) as FeedbackItem;
}


export async function upvoteFeedback(id: string): Promise<FeedbackItem> {
  const existingFeedback = readAll();
  const updatedFeedback = existingFeedback.map((item) => {
    if (item.id === id) {
      return { ...item, votes: item.votes + 1 };
    }
    return item;
  });
  writeAll(updatedFeedback);
  return updatedFeedback.find((feedbackItem) => feedbackItem.id === id) as FeedbackItem;
}
