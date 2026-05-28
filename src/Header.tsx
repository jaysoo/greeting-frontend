import React, { useEffect, useState } from 'react';

interface GreetingResponse {
  greeting: string;
}

export function Header() {
  const [greeting, setGreeting] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/greeting')
      .then((res) => res.json() as Promise<GreetingResponse>)
      .then((data) => {
        if (active) setGreeting(data.greeting);
      })
      .catch(() => {
        // Leave greeting empty on failure; title still renders.
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <header>
      <h1>Acme{greeting ? `, ${greeting}` : ''}</h1>
    </header>
  );
}
