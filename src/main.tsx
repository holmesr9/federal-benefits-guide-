import { Devvit } from '@devvit/public-api';

Devvit.addMenuItem({
  label: 'Say Hello',
  location: 'subreddit',
  onPress: async (_event, context) => {
    const { reddit, ui } = context;
    const subreddit = await reddit.getCurrentSubreddit();
    await reddit.submitPost({
      title: 'Hello from fedbenefitsbot!',
      subredditName: subreddit.name,
      preview: (
        <vstack height="100%" width="100%" alignment="middle center">
          <text size="large">Loading...</text>
        </vstack>
      ),
    });
    ui.showToast({ text: 'Created post!' });
  },
});

Devvit.addCustomPostType({
  name: 'Say Hello',
  height: 'tall',
  render: (_context) => {
    return (
      <vstack height="100%" width="100%" alignment="middle center">
        <text size="xxlarge" weight="bold">
          Hello! 👋
        </text>
      </vstack>
    );
  },
});

export default Devvit;
