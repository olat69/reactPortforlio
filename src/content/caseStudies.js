// Each key is the permanent URL slug of a project in projects.js.
export const studies = {
  "10trials": {
    headline: "How 10Trials uses AI to personalise exam practice",
    summary: "How 10Trials was built to match an exam to its curriculum, generate practice questions and show learners which topics to revisit.",
    imageAlt: "10Trials logo with an arrow in the centre of a target",
    focusArea: "AI product engineering",
    relatedProject: "magical-docs",
    articleSlug: "practical-api-design-fastapi-node",
    sections: [
      {
        heading: "Start with the exam a learner has in mind",
        text: "A learner can describe the exam they’re preparing for without knowing how the syllabus divides it into topics. 10Trials was built around that starting point. The app identifies the exam, matches it to a curriculum and uses the topics in that curriculum to guide question generation.",
      },
      {
        heading: "Separate writing a question from marking it",
        text: "The implementation uses OpenAI for question generation, with a Next.js interface, a FastAPI backend and PostgreSQL. A language model can vary how it asks about the same concept. For questions with a fixed answer, the app checks the learner’s choice against the answer key. That keeps the scoring rule consistent across attempts.",
      },
      {
        heading: "Make the next session easier to plan",
        text: "A score tells a learner how the session went. The more useful question is what to study tomorrow. Imagine two learners who both score seven out of ten. One missed three questions on a single topic. The other missed one question in each of three topics. Showing the missed topics gives each learner a different starting point for revision.",
      },
    ],
  },
  prodculator: {
    headline: "How Prodculator turns film scripts into budget reports",
    summary: "How a film budgeting tool was built that combines AI script analysis with crew costs, tax incentives and comparable productions across locations.",
    imageAlt: "Prodculator home screen with options to upload a screenplay or view a sample report",
    focusArea: "Full-stack AI engineering",
    relatedProject: "10trials",
    articleSlug: "practical-api-design-fastapi-node",
    sections: [
      {
        heading: "Where should a film crew shoot?",
        text: "A producer comparing two locations has to weigh several moving parts. A larger tax incentive in one territory can come with higher crew costs. The screenplay adds its own constraints. At DeoMedia, I built a workflow that brings those considerations together in a report a producer can share with investors.",
      },
      {
        heading: "Connect the script to production data",
        text: "The upload and reporting interface uses React and TypeScript, with a FastAPI and PostgreSQL backend. The analysis uses Anthropic and OpenAI models to identify details in the script that affect the budget. The application combines those details with internal production data so the reader can compare crew costs, incentives and similar films in context.",
      },
      {
        heading: "Deliver a report outside the browser",
        text: "The person uploading a script and the person reviewing the budget may be in different rooms, on different schedules. PDF generation runs as a background task, with Amazon S3 for distribution. That gives the team a document they can circulate after the analysis. The project also includes Stripe billing and a Docker deployment pipeline.",
      },
    ],
  },
  aura: {
    headline: "Building the real-time voice behind Aura by Antroph",
    summary: "Connecting OpenAI speech streaming, FastAPI and WebSockets to coordinate the voice and expressions of Aura by Antroph.",
    imageAlt: "Aura’s story selection screen with an illustrated episode and a personal playlist",
    focusArea: "Voice AI and backend engineering",
    relatedProject: "studio14",
    articleSlug: "observability-admin-dashboards-metrics-ux",
    sections: [
      {
        heading: "When a reply arrives matters",
        text: "In an interactive story, a player makes a choice and waits for the companion to react. Even a well-written reply can feel out of place if the expression changes long before the voice starts. My work at Antroph focused on the timing of that exchange.",
      },
      {
        heading: "Keep speech and expression together",
        text: "The FastAPI backend uses WebSockets to keep a connection open during a conversation. OpenAI speech streaming lets audio start arriving while the rest of a response is still being generated. The work included voice matching and coordinating the companion’s expressions with the spoken reply so the two parts of the performance stay together.",
      },
      {
        heading: "Give the team a way to investigate delays",
        text: "A pause can come from the connection, the speech service or another dependency. Health checks cover the services Aura depends on, with Sentry for errors and Prometheus for metrics. A React dashboard supports the operations team, while Celery and Redis handle background jobs.",
      },
    ],
  },
  studio14: {
    headline: "How Studio14 generates AI portraits from one photo",
    summary: "Using AI image generation to turn a single reference photo into three coordinated studio portraits with consistent styling and lighting.",
    imageAlt: "Three Studio14 portraits of the same person in a black jacket against different backdrops",
    focusArea: "AI image generation",
    relatedProject: "aura",
    articleSlug: "practical-api-design-fastapi-node",
    sections: [
      {
        heading: "Choose a shoot from examples",
        text: "It’s easier to recognise the portrait you want than to describe a lighting setup, camera angle and outfit in a prompt. Studio14 was built around that distinction. A visitor chooses a styled shoot and supplies one clear reference photo. The creative choices are already part of the shoot.",
      },
      {
        heading: "Decide what should stay consistent",
        text: "A set of portraits needs enough variation to make each frame useful. A change in pose or background can do that, but a change in facial features can make the set unusable. The workflow starts with reviewed combinations of poses, outfits and lighting, then uses the same person’s reference across the three images.",
      },
      {
        heading: "Review the portraits together",
        text: "The product combines a Next.js interface, FastAPI, image generation from Black Forest Labs and AWS infrastructure. Quality checks matter at two levels. Each portrait should look realistic on its own, and the person should still look like themselves when the three frames are seen side by side.",
      },
    ],
  },
  "magical-docs": {
    headline: "Magical Docs brings AI code search to GitHub",
    summary: "Building a GitHub app with LangChain and OpenAI so teams can ask questions about code and check each answer against the repository.",
    imageAlt: "Magical Docs landing page introducing automatic documentation for a codebase",
    focusArea: "LLM and RAG engineering",
    articleSlug: "magical-docs-ai-documentation-architecture",
    relatedProject: "prodculator",
    sections: [
      {
        heading: "Answer a question without a local setup",
        text: "Imagine a product manager asking where a checkout flow handles a failed payment. They might know the customer’s experience in detail and have no idea which service or file owns it. Magical Docs lets someone start with that question, even if they had never run the repository.",
      },
      {
        heading: "Give the language model a source",
        text: "A retrieval-augmented generation (RAG) workflow uses LangChain and OpenAI. The GitHub app indexes code and documentation. Embeddings help retrieve passages related to the question, even when the wording differs from the names developers used. The language model receives those passages as context for its answer.",
      },
      {
        heading: "Make it possible to check the answer",
        text: "For the checkout question, a useful response would point to the code handling the failure and explain what the customer sees next. Links to the source lines accompany the explanation. A product manager can share the answer, and an engineer can follow the link to check the implementation. Incremental indexing refreshes the relevant material as the repository changes.",
      },
    ],
  },
};
