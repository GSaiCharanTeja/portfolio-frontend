import { useEffect, useState } from "react";
import {
  Mail,
  Trash2,
  LogOut,
  RefreshCw,
  ArrowLeft,
  MessageSquare,
  User,
  Clock,
  ExternalLink,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function AdminMessages() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // CHECK JWT LOGIN
  // ==========================================

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login", {
        replace: true,
      });

      return;
    }

    fetchMessages();
  }, []);

  // ==========================================
  // FETCH MESSAGES
  // ==========================================

  const fetchMessages = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("adminToken");

      if (!token) {
        navigate("/admin/login", {
          replace: true,
        });

        return;
      }

      const response = await fetch(
        "https://portfolio-backend-bmk8.onrender.com/api/contact",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUsername");

        navigate("/admin/login", {
          replace: true,
        });

        return;
      }

      if (!response.ok) {
        throw new Error(
          "Failed to fetch messages"
        );
      }

      const data = await response.json();

      setMessages(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (error) {
      console.error(
        "Error loading messages:",
        error
      );

      alert(
        "Could not load messages."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // DELETE MESSAGE
  // ==========================================

  const deleteMessage = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this message?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      const token =
        localStorage.getItem(
          "adminToken"
        );

      const response =
        await fetch(
          `https://portfolio-backend-bmk8.onrender.com/api/contact/${id}`,
          {
            method: "DELETE",

            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        localStorage.removeItem(
          "adminToken"
        );

        localStorage.removeItem(
          "adminUsername"
        );

        navigate(
          "/admin/login",
          {
            replace: true,
          }
        );

        return;
      }

      if (!response.ok) {
        throw new Error(
          "Delete failed"
        );
      }

      setMessages(
        (previousMessages) =>
          previousMessages.filter(
            (message) =>
              message.id !== id
          )
      );

    } catch (error) {

      console.error(
        "Delete error:",
        error
      );

      alert(
        "Could not delete message."
      );
    }
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const logout = () => {

    localStorage.removeItem(
      "adminToken"
    );

    localStorage.removeItem(
      "adminUsername"
    );

    navigate(
      "/admin/login",
      {
        replace: true,
      }
    );
  };

  // ==========================================
  // LATEST MESSAGE
  // ==========================================

  const latestMessage =
    messages.length > 0
      ? [...messages].sort(
          (a, b) =>
            new Date(
              b.createdAt
            ) -
            new Date(
              a.createdAt
            )
        )[0]
      : null;

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="admin-messages-page">

      {/* Background */}

      <div className="animated-background">

        <div className="glow glow-one"></div>

        <div className="glow glow-two"></div>

        <div className="glow glow-three"></div>

        <div className="background-grid"></div>

      </div>


      {/* HEADER */}

      <header className="admin-header">

        <div className="admin-header-left">

          <div className="admin-logo">
            SC
          </div>

          <div>

            <span className="admin-label">
              ADMIN PANEL
            </span>

            <h1>
              Messages
            </h1>

          </div>

        </div>


        <div className="admin-header-actions">

          <button
            className="admin-action-button"
            onClick={fetchMessages}
          >
            <RefreshCw size={17} />

            Refresh
          </button>


          <button
            className="admin-action-button logout-button"
            onClick={logout}
          >
            <LogOut size={17} />

            Logout
          </button>

        </div>

      </header>


      {/* CONTENT */}

      <main className="admin-messages-content">


        {/* SUMMARY */}

        <div className="admin-summary-grid">

          <div className="admin-summary-card">

            <div className="summary-icon">
              <Mail size={20} />
            </div>

            <div>

              <span>
                Total Messages
              </span>

              <strong>
                {messages.length}
              </strong>

            </div>

          </div>


          <div className="admin-summary-card">

            <div className="summary-icon">
              <MessageSquare size={20} />
            </div>

            <div>

              <span>
                Latest Message
              </span>

              <strong>

                {latestMessage
                  ? new Date(
                      latestMessage.createdAt
                    ).toLocaleString()
                  : "No messages"}

              </strong>

            </div>

          </div>

        </div>


        {/* TITLE */}

        <div className="admin-page-title">

          <div>

            <span className="admin-section-label">
              CONTACT FORM
            </span>

            <h2>
              Received Messages
            </h2>

            <p>
              Messages submitted through
              your portfolio contact form.
            </p>

          </div>


          <div className="message-count">

            <Mail size={18} />

            <span>
              {messages.length}
            </span>

          </div>

        </div>


        {/* LOADING */}

        {loading && (

          <div className="admin-empty-state">

            <RefreshCw
              size={30}
              className="loading-icon"
            />

            <p>
              Loading messages...
            </p>

          </div>

        )}


        {/* EMPTY */}

        {!loading &&
          messages.length === 0 && (

            <div className="admin-empty-state">

              <Mail size={42} />

              <h3>
                No messages yet
              </h3>

              <p>
                Messages submitted through
                your portfolio contact form
                will appear here.
              </p>

            </div>

          )}


        {/* MESSAGE LIST */}

        {!loading &&
          messages.length > 0 && (

            <div className="messages-list">

              {messages.map(
                (message, index) => (

                  <article
                    className="message-card"
                    key={message.id}
                  >

                    {/* TOP */}

                    <div className="message-card-top">

                      <div className="message-avatar">

                        {message.name
                          ?.charAt(0)
                          ?.toUpperCase() ||
                          "?"}

                      </div>


                      <div className="message-person">

                        <div className="message-name-row">

                          <h3>
                            {message.name}
                          </h3>

                          {index === 0 && (
                            <span className="latest-badge">
                              LATEST
                            </span>
                          )}

                        </div>


                        <a
                          href={`mailto:${message.email}`}
                        >
                          {message.email}
                        </a>

                      </div>


                      <button
                        className="delete-message-button"
                        onClick={() =>
                          deleteMessage(
                            message.id
                          )
                        }
                        title="Delete message"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>


                    {/* META */}

                    <div className="message-meta">

                      <span>
                        <User size={14} />

                        Visitor #{message.id}
                      </span>


                      <span>
                        <Clock size={14} />

                        {message.createdAt
                          ? new Date(
                              message.createdAt
                            ).toLocaleString()
                          : "Unknown date"}
                      </span>

                    </div>


                    {/* MESSAGE */}

                    <div className="message-content">

                      <div className="message-content-title">

                        <MessageSquare
                          size={15}
                        />

                        MESSAGE

                      </div>


                      <p>
                        {message.message}
                      </p>

                    </div>


                    {/* ACTIONS */}

                    <div className="message-actions">

                      <a
                        href={`mailto:${message.email}?subject=Re: Portfolio Contact`}
                        className="reply-message-button"
                      >
                        <Mail size={15} />

                        Reply

                        <ExternalLink
                          size={13}
                        />

                      </a>


                      <button
                        className="delete-text-button"
                        onClick={() =>
                          deleteMessage(
                            message.id
                          )
                        }
                      >
                        <Trash2 size={14} />

                        Delete

                      </button>

                    </div>

                  </article>

                )
              )}

            </div>

          )}

      </main>


      {/* BACK */}

      <button
        className="admin-back-button"
        onClick={() =>
          navigate("/")
        }
      >
        <ArrowLeft size={16} />

        Back to Portfolio
      </button>

    </div>
  );
}

export default AdminMessages;