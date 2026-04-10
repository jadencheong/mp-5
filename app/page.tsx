"use client";
// e.g. > component runs in brwoser
// we're using useState — server components can't hold state

import { useState } from "react";
import createLink from "@/lib/createLink";
import styled from "styled-components";
import Link from "next/link";

// STYLING COMPONENTS

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: #1a1a1a;
  padding: 60px 40px;
  text-align: center;
`;

const Title = styled.h1`
  color: #ffffff;
  font-size: 2rem;
  margin-bottom: 8px;
`;

const SubTitle = styled.h2`
  color: #888888;
  font-size: 0.95rem;
  margin-bottom: 32px;
`;

// card that wraps input form
const Card = styled.div`
  background-color: #2a2a2a;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  padding: 32px;
  max-width: 560px;
  margin: 0 auto 16px auto;
`;

// each input gets row with a label
const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
`;

const Label = styled.label`
  color: #aaaaaa;
  font-size: 0.85rem;
  margin-bottom: 6px;
`;

const Input = styled.input`
  background-color: #1a1a1a;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  padding: 12px 16px;
  color: #ffffff;
  font-size: 0.95rem;
  outline: none;
`;

const Button = styled.button`
  background-color: #7c3aed;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 0.95rem;
  cursor: pointer;
  margin-top: 8px;
`;

// error message handing - render when error string
const ErrorText = styled.p`
  color: #f87171;
  font-size: 0.9rem;
  margin: 0 auto 16px auto;
  max-width: 560px;
`;

// success message - render when success
const ResultCard = styled.div`
  background-color: #2a2a2a;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  padding: 32px;
  margin: 0 auto 16px auto;
  max-width: 560px;
`;

const ResultLabel = styled.p`
  color: #aaaaaa;
  font-size: 0.85rem;
  margin-bottom: 8px;
`;

// shortened URL — show as purple to denote link
const ResultLink = styled(Link)`
  color: #7c3aed;
  font-size: 1rem;
  text-decoration: none;
`;

// COMPONENTS

export default function Home() {
  const [url, setUrl] = useState(""); // what user typed in URL field
  const [alias, setAlias] = useState(""); // what user typed in alias field
  const [error, setError] = useState(""); // error message if something goes wrong
  const [result, setResult] = useState(""); // shortened url to show upon succes

  async function handleSubmit() {
    // clear previous feedback before each new submission
    setError("");
    setResult("");

    // call server action through Next.js
    const res = await createLink(alias, url);

    if (!res.success) {
      // show error that returned
      setError(res.error);
    } else {
      // success! build full shortened url and display
      setResult(`${window.location.origin}/${res.alias}`);

      // clear form
      setUrl("");
      setAlias("");
    }
  }

  return (
      <PageWrapper>
        <Title>URL Shortener</Title>
        <SubTitle>Turn any long URL into a short, shareable link.</SubTitle>

        <Card>
          <FieldGroup>
            <Label>Destination URL</Label>
            <Input
                type="text"
                placeholder="Enter URL (e.g https://www.google.com)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />
          </FieldGroup>

          <FieldGroup>
            <Label>Alias</Label>
            <Input
                type="text"
                placeholder="Enter alias (e.g google)"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
            />
          </FieldGroup>

          <Button onClick={handleSubmit}>Shorten</Button>
        </Card>

        {/* only show if an error */}
        {error && <ErrorText>{error}</ErrorText>}

        {/* only show if success --> this is copyable shortened URL*/}
        {result && (
            <ResultCard>
              <ResultLabel>Your shortened URL:</ResultLabel>
              <ResultLink href={result} target={"_blank"}>
                {result}
              </ResultLink>
            </ResultCard>
        )}
      </PageWrapper>
  );
}