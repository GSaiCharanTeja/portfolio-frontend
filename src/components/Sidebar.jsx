import {
  Home,
  Code2,
  FolderGit2,
  Briefcase,
  Link,
  Activity,
} from "lucide-react";

const icons = [
  Home,
  Code2,
  FolderGit2,
  Briefcase,
  Link,
  Activity,
];

function Sidebar({ currentPage, pages, goToPage }) {
  return (
    <aside className="sidebar">

      <div className="logo">
        ST
      </div>

      <nav className="sidebar-nav">
        {pages.map((page, index) => {
          const Icon = icons[index];

          return (
            <button
              key={page.id}
              className={`sidebar-item ${
                currentPage === index ? "active" : ""
              }`}
              onClick={() => goToPage(index)}
            >
              <Icon size={21} />

              <div>
                <span className="sidebar-number">
                  {page.number}
                </span>

                <span className="sidebar-title">
                  {page.title}
                </span>
              </div>
            </button>
          );
        })}
      </nav>

    </aside>
  );
}

export default Sidebar;