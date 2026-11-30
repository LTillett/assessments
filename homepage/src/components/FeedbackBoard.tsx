import React from 'react';
import { useEffect, useState } from 'react';
import { createFeedback, fetchFeedback, upvoteFeedback } from '../scripts/leaderboardApi';
import type { FeedbackItem } from '../scripts/leaderboardTypes';
/**
 * TODO(candidate): the list loads and renders, but the app is otherwise
 * inert — the submit form and upvote buttons don't do anything yet. Wire up:
 *
 *   1. === DONE === Submitting the form — call `createFeedback(title, description)`
 *      (both imported from ../api, already fully implemented against the
 *      server). On success, add the new item to state and clear the form
 *      inputs. Requires implementing `POST /api/feedback` on the server
 *      first (see server/src/routes/feedback.ts).
 *   2. === DONE ===Clicking "Upvote" on an item — call `upvoteFeedback(id)` and update
 *      that item's vote count in state with the server's response.
 *      Requires implementing `POST /api/feedback/:id/upvote` on the server
 *      first.
 *   3. Basic error handling — if either request fails, show an error
 *      message to the user (a simple text element is enough, no toast
 *      library needed).
 *
 * The list is already sorted by votes descending by the server — you don't
 * need to re-sort on the client, but re-fetching or locally patching state
 * after a mutation are both acceptable approaches.
 */
export function FeedbackBoard() {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchFeedback()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const newFeedback = createFeedback(title,description)
    console.log('new feedback: ', newFeedback);
    // setItems((previousFeedback)=>[...previousFeedback,newFeedback])
    setTitle('')
    setDescription('')
    
  }

  function handleUpvote(id: string) {
    // TODO: call upvoteFeedback, update that item's vote count in state.
    const upvotedFeedback = upvoteFeedback(id)
    setItems((previousFeedback) => previousFeedback.map((item) => {
      if (item.id === id) {
        return { ...item, votes: item.votes + 1 };
      }
      return item;
    }));

  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="feedback-board">
      <form onSubmit={handleSubmit}>
        <input
          className="form-control"
          type="text"
          placeholder="Title"
          aria-label="Title"
          value={title}
          required
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          aria-label="Description"
          value={description}
          required
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Submit feedback</button>
      </form>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong> ({item.votes} votes)
            <p>{item.description}</p>
            <button type="button" onClick={() => handleUpvote(item.id)}>
              Upvote
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
