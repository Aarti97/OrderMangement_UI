const SearchTabs = ({ search, setSearch, status, setStatus }) => (
  <div className="search-tabs">
    <input
      placeholder="Search customer, phone, building..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <div className="tabs">
      {["all", "active", "inactive"].map(s => (
        <span
          key={s}
          className={status === s ? "active" : ""}
          onClick={() => setStatus(s)}
        >
          {s.toUpperCase()}
        </span>
      ))}
    </div>
  </div>
);

export default SearchTabs;
