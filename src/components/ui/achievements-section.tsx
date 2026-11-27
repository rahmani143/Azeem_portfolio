import React from "react";
import { AchievementsClient } from "./achievements-client";

type LeetCodeResponse = {
  solvedProblem: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
};

const isLeetCodeResponse = (data: unknown): data is LeetCodeResponse =>
  typeof data === "object" &&
  data !== null &&
  "solvedProblem" in data &&
  typeof data.solvedProblem === "number" &&
  "easySolved" in data &&
  typeof data.easySolved === "number" &&
  "mediumSolved" in data &&
  typeof data.mediumSolved === "number" &&
  "hardSolved" in data &&
  typeof data.hardSolved === "number";

export const AchievementsSection = async ({ username }: { username: string }) => {
  let leetcodeData: {
    status: string;
    totalSolved?: number;
    easySolved?: number;
    mediumSolved?: number;
    hardSolved?: number;
  } = { status: "error" };
  
  try {
    const res = await fetch(`https://alfa-leetcode-api.onrender.com/${username}/solved`, {
      next: { revalidate: 300 }
    });
    if (!res.ok) {
      throw new Error(`LeetCode API returned HTTP ${res.status}`);
    }

    const data: unknown = await res.json();
    if (!isLeetCodeResponse(data)) {
      throw new Error("LeetCode API returned an unexpected response");
    }

    leetcodeData = {
      status: "success",
      totalSolved: data.solvedProblem,
      easySolved: data.easySolved,
      mediumSolved: data.mediumSolved,
      hardSolved: data.hardSolved
    };
  } catch (error) {
    console.error("Failed to fetch LeetCode stats:", error);
  }

  return <AchievementsClient leetcode={leetcodeData} />;
};
