import { useState, useEffect } from 'react';

const fallbackQuotes = [
  { text: 'The beautiful thing about learning is that no one can take it away from you.', author: 'B.B. King' },
  { text: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela' },
  { text: 'The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.', author: 'Brian Herbert' },
  { text: 'Live as if you were to die tomorrow. Learn as if you were to live forever.', author: 'Mahatma Gandhi' },
  { text: 'An investment in knowledge pays the best interest.', author: 'Benjamin Franklin' }
];

const Quote = () => {
  const [quote, setQuote] = useState(() => 
    fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]
  );

  useEffect(() => {
    const fetchQuote = () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      
      fetch('https://api.quotable.io/random?tags=education,wisdom,success', {
        signal: controller.signal
      })
        .then(response => response.json())
        .then(data => {
          setQuote({ text: data.content, author: data.author });
          clearTimeout(timeoutId);
        })
        .catch(() => {});
    };

    fetchQuote();
    const interval = setInterval(fetchQuote, 300000); // 5 minutes
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="quote">
      <div className="quote-icon">💫</div>
      <p>"{quote.text}"</p>
      <span>— {quote.author}</span>
    </div>
  );
};

export default Quote;