import React from "react";
import InfoCard from "../components/InfoCard";
import PostItem from "../components/PostItem";

const infoCards = [
  {
    title: "Get started",
    description:
      "Read our getting started guide to get the most out of your Capitalmind premium subscription.",
    linkText: "Read full post",
  },
  {
    title: "Community",
    description:
      "Join the conversation on our exclusive community on Slack for Capitalmind Premium Subscribers",
    linkText: "Join",
  },
  {
    title: "Visit website",
    description: "Keep up with our latest content on our website",
    linkText: "Visit",
  },
];

const latestPosts = [
  {
    date: "Apr 10, 2024",
    title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
    summary:
      "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold.",
  },
  {
    date: "Apr 05, 2024",
    title:
      "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
    summary:
      "Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation.",
  },
];

const Home = () => {
  return (
    <div className="p-6 lg:p-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Home</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {infoCards.map((card) => (
          <InfoCard key={card.title} {...card} />
        ))}
      </div>

      <hr className="mb-8 border-gray-200" />

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Posts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
        {latestPosts.map((post) => (
          <PostItem key={post.title} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Home;
