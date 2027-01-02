import './Header.css';

interface HeaderProps {
  title: string;
}

const Header = ({ title }: HeaderProps) => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1>{title}</h1>
      </div>

      <div className="topbar-right">
        <div className="header-search">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search monitors..."
          />
          <span className="search-shortcut">⌘ K</span>
        </div>

        <div className="connection-status">
          <span className="status-dot"></span>
          <span>LIVE WS</span>
        </div>
      </div>
    </header>
  );
};

export default Header;