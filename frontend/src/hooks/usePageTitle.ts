import { useEffect } from "react";

const usePageTitle = (title: string) => {
  useEffect(() => {
    document.title = `Chatly | ${title}`;
    return () => {
      document.title = "Chatly";
    };
  }, [title]);
};

export default usePageTitle;
