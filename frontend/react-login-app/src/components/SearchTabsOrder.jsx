const STATUSES = ["ALL", "PENDING", "PROCESS", "COMPLETE"];

const SearchOrderTabs = ({ search, setSearch, status, setStatus }) => {
  return (
    <div className="search-tabs">
      <input
        type="text"
        placeholder="Search customer Id..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="tabs">
        {STATUSES.map((s) => (
          <span
            key={s}
            className={status === s ? "active" : ""}
            onClick={() => setStatus(s)}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SearchOrderTabs;
