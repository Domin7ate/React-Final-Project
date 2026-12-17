import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();

    const search = event.currentTarget.searchInput.value.trim();

    if (search) {
      navigate(`/?search=${encodeURIComponent(search)}`);
    }
  }
  return (
    <nav>
      <div className="logo">
        <div className="logo__title">
          <span>Christmas</span> Flix
        </div>
      </div>

      <form className="search-form" id="searchForm" onSubmit={handleSearch}>
        <div className="search-form__group">
          <input
            className="search-form__input"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            required
          />
          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
          >
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>
    </nav>
  );
}

export default Navbar;
