import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const OpinionsContext = createContext({
  opinions: null,
  addOpinion: (opinion) => {},
  upvoteOpinion: (id) => {},
  downvoteOpinion: (id) => {},
});

export const OpinionContextProvider = ({ children }) => {
  const [opinions, setOpinions] = useState(null);

  useEffect(() => {
    const loadOpinion = async () => {
      const response = await axios.get("http://localhost:3000/opinions");
      if (response.status !== 200) {
        return;
      }
      const opinion = await response.data;
      setOpinions(opinion);
    };
    loadOpinion();
  }, []);

  const addOpinion = async (enteredOpinion) => {
    const response = await axios.post(
      "http://localhost:3000/opinions",
      enteredOpinion,
    );

    if (response.status !== 200) {
      return;
    }

    const opinion = await response.data;
    setOpinions((prevOpinion) => [opinion, ...prevOpinion]);
  };

  const upvoteOpinion = async (id) => {
    const response = await axios.post(
      `http://localhost:3000/opinions/${id}/upvote`,
    );

    if (response.status !== 200) {
      return;
    }

    setOpinions((prevOpinions) => {
      return prevOpinions.map((opinion) => {
        if (opinion.id === id) {
          return { ...opinion, votes: opinion.votes + 1 };
        }
        return opinion;
      });
    });
  };

  const downvoteOpinion = async (id) => {
    const response = await axios.post(
      `http://localhost:3000/opinions/${id}/downvote`,
    );

    if (response.status !== 200) {
      return;
    }
    setOpinions((prevOpinions) => {
      return prevOpinions.map((opinion) => {
        if (opinion.id === id) {
          return { ...opinion, votes: opinion.votes - 1 };
        }
        return opinion;
      });
    });
  };

  const opinionCtx = {
    opinions: opinions,
    addOpinion,
    upvoteOpinion,
    downvoteOpinion,
  };

  return <OpinionsContext value={opinionCtx}>{children}</OpinionsContext>;
};
