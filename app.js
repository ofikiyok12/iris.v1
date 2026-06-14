// IRIS — conversation demo

document.addEventListener('DOMContentLoaded', () => {
  const conversationRoot = document.querySelector('[data-conversation-demo]');
  if (!conversationRoot) return;

  const conversationContent = conversationRoot.querySelector('[data-conversation-content]');
  const conversationEmpty = conversationRoot.querySelector('[data-conversation-empty]');
  const scrollButton = conversationRoot.querySelector('[data-conversation-scroll-button]');

  const allMessages = [
    {
      id: '1',
      role: 'user',
      parts: [
        {
          type: 'text',
          text: 'Hey, I need help with my order',
        },
      ],
    },
    {
      id: '2',
      role: 'assistant',
      parts: [
        {
          type: 'text',
          tokens: ['Hi!', ' I\'d', ' be', ' happy', ' to', ' help', ' you', ' with', ' your', ' order.', ' Could', ' you', ' please', ' provide', ' your', ' order', ' number?'],
          text: "Hi! I'd be happy to help you with your order. Could you please provide your order number?",
        },
      ],
    },
    {
      id: '3',
      role: 'user',
      parts: [
        {
          type: 'text',
          text: "It's ORDER-12345",
        },
      ],
    },
    {
      id: '4',
      role: 'assistant',
      parts: [
        {
          type: 'text',
          tokens: ['Thank', ' you!', ' Let', ' me', ' pull', ' up', ' your', ' order', ' details.', ' I', ' can', ' see', ' that', ' your', ' order', ' was', ' placed', ' on', ' March', ' 15th', ' and', ' is', ' currently', ' being', ' processed.', ' It', ' should', ' ship', ' within', ' the', ' next', ' 1-2', ' business', ' days.', ' Is', ' there', ' anything', ' specific', ' you\'d', ' like', ' to', ' know', ' about', ' this', ' order?'],
          text: "Thank you! Let me pull up your order details. I can see that your order was placed on March 15th and is currently being processed. It should ship within the next 1-2 business days. Is there anything specific you'd like to know about this order?",
        },
      ],
    },
    {
      id: '5',
      role: 'user',
      parts: [
        {
          type: 'text',
          text: 'Can I change the shipping address?',
        },
      ],
    },
    {
      id: '6',
      role: 'assistant',
      parts: [
        {
          type: 'text',
          tokens: ['Absolutely!', ' Since', ' the', ' order', ' hasn\'t', ' shipped', ' yet,', ' I', ' can', ' update', ' the', ' shipping', ' address', ' for', ' you.', ' What', ' would', ' you', ' like', ' the', ' new', ' address', ' to', ' be?'],
          text: "Absolutely! Since the order hasn't shipped yet, I can update the shipping address for you. What would you like the new address to be?",
        },
      ],
    },
  ];

  const renderedMessages = [];
  const timeouts = [];
  const intervals = [];
  let streamingMessageIndex = null;
  let streamingContent = '';

  const scrollToBottom = (behavior = 'smooth') => {
    conversationContent.scrollTo({ top: conversationContent.scrollHeight, behavior });
  };

  const makeAvatar = (talking = false) => {
    const avatar = document.createElement('div');
    avatar.className = 'conversation-avatar';

    const orb = document.createElement('div');
    orb.className = 'orb-mini';
    if (talking) orb.classList.add('talking');

    avatar.appendChild(orb);
    return avatar;
  };

  const renderMessage = (message, content) => {
    const messageRow = document.createElement('div');
    messageRow.className = `conversation-message conversation-message-${message.role}`;

    const messageBubble = document.createElement('div');
    messageBubble.className = 'conversation-bubble';
    messageBubble.textContent = content;

    if (message.role === 'assistant') {
      messageRow.appendChild(messageBubble);
      messageRow.appendChild(makeAvatar());
    } else {
      messageRow.appendChild(messageBubble);
    }

    return messageRow;
  };

  const renderStreamingMessage = (message, content) => {
    const messageRow = document.createElement('div');
    messageRow.className = `conversation-message conversation-message-${message.role}`;

    const messageBubble = document.createElement('div');
    messageBubble.className = 'conversation-bubble';
    messageBubble.textContent = content || '\u200B';

    messageRow.appendChild(messageBubble);

    if (message.role === 'assistant') {
      messageRow.appendChild(makeAvatar(true));
    }

    return messageRow;
  };

  const updateEmptyState = () => {
    conversationEmpty.hidden = renderedMessages.length > 0 || streamingMessageIndex !== null;
  };

  const appendMessage = (message) => {
    const part = message.parts[0];
    if (!part || part.type !== 'text') return;

    const messageNode = renderMessage(message, part.text);
    renderedMessages.push(message);
    conversationContent.appendChild(messageNode);
    updateEmptyState();
    scrollToBottom('auto');
  };

  const startStreaming = (message, part, messageIndex) => {
    streamingMessageIndex = messageIndex;
    streamingContent = '';
    updateEmptyState();

    const streamingNode = renderStreamingMessage(message, '');
    conversationContent.appendChild(streamingNode);
    scrollToBottom('auto');

    let tokenIndex = 0;
    const bubble = streamingNode.querySelector('.conversation-bubble');

    const streamInterval = window.setInterval(() => {
      if (tokenIndex < part.tokens.length) {
        streamingContent += part.tokens[tokenIndex];
        bubble.textContent = streamingContent;
        tokenIndex += 1;
        scrollToBottom();
        return;
      }

      window.clearInterval(streamInterval);
      const completedNode = renderMessage(message, part.text);
      conversationContent.replaceChild(completedNode, streamingNode);
      renderedMessages.push(message);
      streamingMessageIndex = null;
      streamingContent = '';
      updateEmptyState();
      scrollToBottom('auto');

      const nextMessageDelay = window.setTimeout(() => addNextMessage(messageIndex + 1), 500);
      timeouts.push(nextMessageDelay);
    }, 100);

    intervals.push(streamInterval);
  };

  const addNextMessage = (currentMessageIndex = 0) => {
    if (currentMessageIndex >= allMessages.length) return;

    const message = allMessages[currentMessageIndex];
    const part = message.parts[0];

    if (message.role === 'assistant' && part && part.type === 'text' && part.tokens) {
      startStreaming(message, part, currentMessageIndex);
      return;
    }

    appendMessage(message);
    const nextDelay = window.setTimeout(() => addNextMessage(currentMessageIndex + 1), 800);
    timeouts.push(nextDelay);
  };

  scrollButton.addEventListener('click', () => scrollToBottom());

  const initialDelay = window.setTimeout(() => addNextMessage(0), 1000);
  timeouts.push(initialDelay);

  updateEmptyState();

  window.addEventListener('beforeunload', () => {
    timeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
    intervals.forEach((intervalId) => window.clearInterval(intervalId));
  });
});
