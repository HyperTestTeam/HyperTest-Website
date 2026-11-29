import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./chatbot.css";

function Chatbot() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const serviceOptions = [
    {
      title: "AI Solutions & Digital Innovation",
      description: "AI, automation and digital transformation.",
      id: "ai-solutions",
      icon: "🤖",
    },
    {
      title: "E-Commerce Solutions",
      description: "Smart and scalable online business solutions.",
      id: "ecommerce-solutions",
      icon: "🛒",
    },
    {
      title: "Business Consulting",
      description: "Strategies to improve business performance.",
      id: "business-consulting",
      icon: "💼",
    },
    {
      title: "Resource Management Solutions",
      description: "Efficient workforce and resource management.",
      id: "resource-management",
      icon: "📊",
    },
  ];

  const quickActions = [
    { title: "Explore Services", icon: "✦", action: "services" },
    { title: "Career Opportunities", icon: "💼", action: "career" },
    { title: "About HyperTest", icon: "🏢", action: "about" },
    { title: "Contact Us", icon: "✉", action: "contact" },
  ];

  const handleServiceClick = (service) => {
    navigate(`/services#${service.id}`);
    setIsOpen(false);
  };

  const getReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("contact")) {
      return "You can contact our team through the Contact Us section on this website.";
    }

    if (msg.includes("about")) {
      return "HyperTest Inc. focuses on technology, innovation and digital solutions.";
    }

    if (
      msg.includes("hello") ||
      msg.includes("hi") ||
      msg.includes("hey")
    ) {
      return "Hello! 😊 How can I help you today?";
    }

    if (msg.includes("career") || msg.includes("job")) {
      return "Interested in joining HyperTest Inc.? Please visit our Careers page to explore opportunities.";
    }

    if (msg.includes("email")) {
      return "You can email us at info@hypertestinc.in";
    }

    if (msg.includes("thank")) {
      return "You're welcome! 😊 Happy to help you.";
    }

    return "Thanks for your message! Please visit our Contact Us section for more information.";
  };

  const handleQuickAction = (action) => {
    const selectedAction = quickActions.find(
      (item) => item.action === action
    );

    if (!selectedAction) return;

    const isServicesRequest = action === "services";

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: selectedAction.title,
      },
      {
        sender: "bot",
        text: isServicesRequest
          ? "Explore our technology and business solutions. Select a service to learn more:"
          : getReply(action),
        options: isServicesRequest ? serviceOptions : [],
      },
    ]);
  };

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 👋 Welcome to HyperTest Inc. How can we help you today?",
    },
  ]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const userMessage = message.trim();
    const isServicesRequest =
      userMessage.toLowerCase().includes("service");

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
      {
        sender: "bot",
        text: isServicesRequest
          ? "Explore our services below. Select one to learn more:"
          : getReply(userMessage),
        options: isServicesRequest ? serviceOptions : [],
      },
    ]);

    setMessage("");
  };

  return (
    <div className="chatbot">

      {/* CHAT WINDOW */}

      {isOpen && (
        <div className="chat-window">

          {/* HEADER */}

          <div className="chat-header">

            <div className="chat-header-brand">

              <img
                src="/HyperTest_logo.png"
                alt="HyperTest Inc."
                className="chat-header-logo"
              />

              <div className="chat-header-status">
                <span className="online-dot"></span>
                <span> Online </span>
              </div>

            </div>

            <button
              type="button"
              className="chat-header-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>

          </div>

          {/* CHAT MESSAGES */}

          <div className="chat-messages">

            {messages.map((msg, index) => (
              <div className={`chat-message-group ${msg.sender}`} key={index}>

                <div className="chat-message-content">

                  <div className={`chat-message ${msg.sender}`}>
                    {msg.text}
                  </div>

                  {/* SERVICE CARDS */}

                  {msg.options && msg.options.length > 0 && (
                    <div
                      className="chat-service-options"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "7px",
                        width: "100%",
                        marginTop: "10px"
                      }}
                    >
                      {serviceOptions.map((item) => (
                        <button
                          type="button"
                          className="chat-service-option"
                          key={item.id}
                          onClick={() => handleServiceClick(item)}
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            width: "100%",
                            height: "40px",
                            minHeight: "40px",
                            padding: "4px 8px",
                            gap: "8px",
                            boxSizing: "border-box",
                            overflow: "hidden"
                          }}
                        >
                          <span
                            className="service-icon"
                            style={{
                              width: "24px",
                              height: "24px",
                              minWidth: "24px",
                              fontSize: "12px",
                              flexShrink: 0
                            }}
                          >
                            {item.icon}
                          </span>

                          <div
                            className="service-info"
                            style={{
                              flex: 1,
                              minWidth: 0,
                              overflow: "hidden"
                            }}
                          >
                            <strong
                              style={{
                                display: "block",
                                fontSize: "12px",
                                lineHeight: "1.2",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis"
                              }}
                            >
                              {item.title}
                            </strong>
                          </div>

                          <span
                            className="service-arrow"
                            style={{
                              fontSize: "13px",
                              flexShrink: 0,
                              marginLeft: "auto"
                            }}
                          >
                            ›
                          </span>
                        </button>
                      ))}
                    </div>
                  )}


                  {/* QUICK ACTIONS */}

                  {index === 0 && msg.sender === "bot" &&
                    messages.length === 1 && (
                      <div
                        className="chat-quick-actions"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "20px",
                          width: "100%",
                          marginTop: "14px"
                        }}
                      >
                        {quickActions.map((item) => (
                          <button
                            type="button"
                            className="chat-quick-action"
                            key={item.action}
                            onClick={() => handleQuickAction(item.action)}
                            style={{
                              width: "100%",
                              margin: 0,
                              flexShrink: 0
                            }}
                          >
                            <span className="quick-action-icon">{item.icon}</span>

                            <span className="quick-action-title">
                              {item.title}
                            </span>

                            <span className="quick-action-arrow">›</span>
                          </button>
                        ))}
                      </div>
                    )}

                </div>

              </div>
            ))}

          </div>

          {/* INPUT AREA */}

          <form className="chat-input" onSubmit={sendMessage}>

            <input
              type="text"
              placeholder="Ask us anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label="Type your message"
            />

            <button type="submit" aria-label="Send message">
              ➤
            </button>

          </form>

        </div>
      )}

      {/* FLOATING CHATBOT BUTTON */}

      <button
        type="button"
        className="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >

        {isOpen ? (
          <span className="chat-close-icon">×</span>
        ) : (
          <img
            src="/chatbot1.png"
            alt="HyperTest AI Chatbot"
          />
        )}

      </button>

    </div>
  );
}

export default Chatbot;
