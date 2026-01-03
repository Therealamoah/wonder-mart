import { useState } from 'react';

export default function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b py-4">
      <button onClick={() => setIsOpen(!isOpen)} className="flex justify-between w-full">
        <span>{question}</span>
        <span>{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && <p className="mt-2">{answer}</p>}
    </div>
  );
}