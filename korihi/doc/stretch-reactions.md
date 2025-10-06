# Stretch Exercise: Reaction emoji

The korihi api supports adding "reactions" to a post, but we need some
code on the frontend to support users viewing reactions and adding their own reactions.

The supported emoji to use in reactions are: `🎷💋🐻🦝🍜`, but if you complete this stretch material and let a facilitator know then you can add one of your choice to the list (nothing too spicy please).

Here's an example of a post with reactions

```json
{
    "author": {
        "id": 43,
        "self": "https://korihi.devacademy.life/api/v1/users/43",
        "posts": "https://korihi.devacademy.life/api/v1/posts/by/meetjohngray",
        "user_name": "meetjohngray",
        "display_name": null,
        "bio": null
    },
    "id": 199,
    "self": "https://korihi.devacademy.life/api/v1/posts/199",
    "text": "working now?",
    "reactions": {
        "`🍜`": 1,
        "🦝": 1
    },
    "created_at": 1718239162000,
    "reply_count": 0,
    "replies": "https://korihi.devacademy.life/api/v1/posts/199/replies"
}
```

The `reactions` property is an object where the keys are emoji representing how the user reacted to the post, and the values are how many users had that reaction.

e.g. in this case one user reacted with `🦝` and one user reacted with `🍜`


## 1. Adding a reaction with thunderclient

To add a reaction to a post, we POST that emoji in `text/plain` to `/api/v1/post/${id}/reactions`

Open thunderclient and send a `🎷` reaction to one of your own posts.

### Tips

- In the body tab, choose "Text" to send a `text/plain` body
- Make sure you send exactly the emoji with nothing else (including whitespace)
- The response should be a 201 or 204

Then fetch that same post in thunderclient and see that your reaction is in the response.

## 2. Displaying reaction counts on posts

Add a visual component to each post that displays any reactions and the number of each reaction.

## 3. Adding a reaction from your react frontend

Write a new hook to add reactions to a post, it should call `useMutation` and the `onSuccess` callback should invalidate queries for that specific post id.

You can send a `text/plain` request with superagent with the `.set()` method or the `.type()` method.

```js
await request
  .post(`/api/v1/posts/${id}/reactions`)
  .set('Content-Type', 'text/plain')
  .send('💋')

// or the shorter way
await request
  .post(`/api/v1/posts/${id}/reactions`)
  .type('text/plain')
  .send('💋')
```

Add a button on each post component that sends the same reaction. Once you have that working, think about what a good UI would be for this feature.

Maybe a `<select>` would work well? or a modal? There's some libraries on npm for exactly this sort of thing.