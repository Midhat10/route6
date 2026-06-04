import { useState } from "react";
import type { SetURLSearchParams } from "react-router-dom";

type BlogFilterType = {
  setSearchParams: SetURLSearchParams;
  postQuery: string;
  latest: boolean;
};

function BlogFilter({ setSearchParams, postQuery, latest }: BlogFilterType) {
  const [search, setSearch] = useState(postQuery);
  const [checked, setChecked] = useState(latest);
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const query = form.search.value;
    const isLatest = form.latest.checked;
    const params: { post?: string; latest?: string } = {};

    if (query.length) params.post = query;
    if (isLatest) params.latest = "true";

    setSearchParams(params);
  };
  return (
    <form autoComplete="false" onSubmit={handleSubmit}>
      <label>
        <input
          type="checkbox"
          name="latest"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
      </label>
      <input
        name="search"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <input type="submit" value="Search" />
    </form>
  );
}

export default BlogFilter;
