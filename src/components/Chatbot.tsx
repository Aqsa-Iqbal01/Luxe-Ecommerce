'use client';

import { useState } from 'react';
import { Product } from '@/types';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  product?: Product;
}

interface ChatbotProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
}

export function Chatbot({ products, onAddToCart }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! 👋 I\'m your shopping assistant. I can help you find products and add them to your cart. Try saying "add elegant black dress to my cart" or "show me women\'s collection"',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const botResponse = generateBotResponse(text, products, onAddToCart);
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl w-96 h-[500px] flex flex-col mb-4 border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-amber-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">Shopping Assistant</h3>
              <p className="text-xs text-amber-100">AI-powered shopping help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-slate-800 p-2 rounded-full transition"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg) => (
              <div key={msg.id}>
                <div
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                      msg.sender === 'user'
                        ? 'bg-amber-600 text-white rounded-br-none'
                        : 'bg-white text-slate-900 rounded-bl-none border border-slate-200'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
                {msg.product && (
                  <div className="mt-2 bg-white border border-slate-200 rounded-lg p-3 max-w-xs">
                    <img
                      src={msg.product.image}
                      alt={msg.product.name}
                      className="w-full h-32 object-cover rounded mb-2"
                    />
                    <p className="font-semibold text-sm text-slate-900">{msg.product.name}</p>
                    <p className="text-xs text-slate-600 mb-1">Rs. {msg.product.price}</p>
                    <p className="text-xs text-slate-500 mb-2">{msg.product.description}</p>
                    <button
                      onClick={() => {
                        onAddToCart(msg.product!, 1);
                        setMessages((prev) => [
                          ...prev,
                          {
                            id: Date.now().toString(),
                            text: `✓ Added ${msg.product!.name} to your cart!`,
                            sender: 'bot',
                            timestamp: new Date(),
                          },
                        ]);
                      }}
                      className="w-full bg-amber-600 text-white py-2 rounded text-xs font-semibold hover:bg-amber-700 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 p-3 flex gap-2 bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(input)}
              placeholder="Type or say a product name..."
              className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition"
            />
            <button
              onClick={() => handleSendMessage(input)}
              className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition font-semibold text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-slate-900 to-amber-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition text-2xl"
      >
        🤖
      </button>
    </div>
  );
}

function generateBotResponse(userInput: string, products: Product[], onAddToCart: (product: Product, quantity: number) => void): Message {
  const input = userInput.toLowerCase().trim();

  // Handle "add to cart" requests - AUTO ADD (improved matching)
  if ((input.includes('add') && input.includes('cart')) || input.includes('add to art')) {
    // Extract product name - remove common phrases
    let productName = input
      .replace(/add\s+/gi, '')
      .replace(/to\s+my\s+cart/gi, '')
      .replace(/to\s+cart/gi, '')
      .replace(/to\s+art/gi, '')
      .replace(/this\s+in\s+my\s+cart/gi, '')
      .trim();

    if (productName.length > 1) {
      // Split into keywords for better matching
      const keywords = productName.split(/\s+/).filter(k => k.length > 2);

      // Score-based matching
      let bestMatch: Product | null = null;
      let bestScore = 0;

      products.forEach(product => {
        const productNameLower = product.name.toLowerCase();
        const descriptionLower = product.description.toLowerCase();
        let score = 0;

        // Exact name match gets highest priority
        if (productNameLower === productName) {
          score += 100;
        } else if (productNameLower.includes(productName)) {
          score += 10;
        }

        // Check each keyword
        keywords.forEach(keyword => {
          if (productNameLower.includes(keyword)) score += 3;
          if (descriptionLower.includes(keyword)) score += 1;
        });

        if (score > bestScore) {
          bestScore = score;
          bestMatch = product;
        }
      });

      if (bestMatch && bestScore > 0) {
        onAddToCart(bestMatch, 1);
        const matchedProduct = bestMatch as Product;
        return {
          id: Date.now().toString(),
          text: `✓ Automatically added "${matchedProduct.name}" to your cart!`,
          sender: 'bot',
          timestamp: new Date(),
        };
      }
    }
  }

  // Smart product search FIRST (before category matching)
  const keywords = input.split(/\s+/).filter(k => k.length > 2);
  let bestMatch: Product | null = null;
  let bestScore = 0;

  products.forEach(product => {
    const productNameLower = product.name.toLowerCase();
    const descriptionLower = product.description.toLowerCase();
    let score = 0;

    // Exact name match gets highest priority
    if (productNameLower === input) {
      score += 100;
    } else if (productNameLower.includes(input)) {
      score += 10;
    }

    // Keyword matching
    keywords.forEach(keyword => {
      if (productNameLower.includes(keyword)) score += 3;
      if (descriptionLower.includes(keyword)) score += 1;
    });

    if (score > bestScore) {
      bestScore = score;
      bestMatch = product;
    }
  });

  if (bestMatch && bestScore > 0) {
    const matchedProduct = bestMatch as Product;
    return {
      id: Date.now().toString(),
      text: `Found "${matchedProduct.name}" for you! Click the button below to add it to your cart.`,
      sender: 'bot',
      timestamp: new Date(),
      product: bestMatch,
    };
  }

  if (input.includes('hello') || input.includes('hi')) {
    return {
      id: Date.now().toString(),
      text: 'Hi! 👋 How can I help you today? You can ask me to show products or say "add [product name] to cart" to automatically add items!',
      sender: 'bot',
      timestamp: new Date(),
    };
  }

  if (input.includes('women') || input.includes('dress') || input.includes('top')) {
    const womenProducts = products.filter((p) => p.category === 'women');
    return {
      id: Date.now().toString(),
      text: `Here are our women's dresses and clothing:\n${womenProducts.slice(0, 5).map((p) => `• ${p.name} - Rs. ${p.price}`).join('\n')}`,
      sender: 'bot',
      timestamp: new Date(),
      product: womenProducts[0],
    };
  }

  if (input.includes('men') || input.includes('shirt') || input.includes('jeans')) {
    const menProducts = products.filter((p) => p.category === 'men');
    return {
      id: Date.now().toString(),
      text: `Here are our men's clothing:\n${menProducts.slice(0, 5).map((p) => `• ${p.name} - Rs. ${p.price}`).join('\n')}`,
      sender: 'bot',
      timestamp: new Date(),
      product: menProducts[0],
    };
  }

  if (input.includes('shoes')) {
    const shoes = products.filter((p) => p.category === 'shoes');
    return {
      id: Date.now().toString(),
      text: `Here are our shoes:\n${shoes.slice(0, 5).map((p) => `• ${p.name} - Rs. ${p.price}`).join('\n')}`,
      sender: 'bot',
      timestamp: new Date(),
      product: shoes[0],
    };
  }

  if (input.includes('accessories')) {
    const accessories = products.filter((p) => p.category === 'accessories');
    return {
      id: Date.now().toString(),
      text: `Here are our accessories:\n${accessories.slice(0, 5).map((p) => `• ${p.name} - Rs. ${p.price}`).join('\n')}`,
      sender: 'bot',
      timestamp: new Date(),
      product: accessories[0],
    };
  }

  if (input.includes('bags')) {
    const bags = products.filter((p) => p.category === 'bags');
    return {
      id: Date.now().toString(),
      text: `Here are our bags:\n${bags.slice(0, 5).map((p) => `• ${p.name} - Rs. ${p.price}`).join('\n')}`,
      sender: 'bot',
      timestamp: new Date(),
      product: bags[0],
    };
  }

  return {
    id: Date.now().toString(),
    text: 'I can help with:\n• Women\n• Men\n• Shoes\n• Accessories\n• Bags\n\nOr just tell me a product name!',
    sender: 'bot',
    timestamp: new Date(),
  };
}
