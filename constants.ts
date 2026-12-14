export const RAW_DATA = {
  frameworks: `id,category,framework_acronym,display_name,components,structure_template,description
501,General-Purpose,RACE,RACE Framework,"Role, Action, Context, Expectation",{Role} {Task} {Context} {Format},A concise methodology for clear prompts. Best for daily tasks.
502,General-Purpose,CO-STAR,CO-STAR Framework,"Context, Objective, Style, Tone, Audience, Response",{Context} {Task} {Constraint_Style} {Constraint_Tone} {Audience} {Format},Comprehensive structure for high-stakes content. The industry standard.
503,General-Purpose,APE,A.P.E. Model,"Act, Prompt, Evaluate",{Role} {Task} {Constraint_Evaluation},Simple 3-step process. Great for beginners or quick interactions.
504,General-Purpose,TAG,TAG Framework,"Task, Audience, Guardrails",{Task} {Audience} {Constraint_Restriction},Prioritizes clarity and constraints. Good for strict output requirements.
505,Reasoning & Logic,CoT,Chain of Thought,"Problem, Reasoning Steps, Solution",{Context} {Task} {Constraint_CoT},Forces the AI to articulate reasoning sequentially. Best for complex logic.
506,Reasoning & Logic,ToT,Tree of Thought,"Problem, Multiple Paths, Selection",{Task} {Constraint_ToT},Explores multiple reasoning trajectories before deciding. Best for strategy.
507,Reasoning & Logic,ReAct,Reasoning + Acting,"Thought, Action, Observation",{Role} {Task} {Constraint_ReAct},Alternates between thinking and acting (tools). Best for research agents.
508,Reasoning & Logic,Self-Ask,Self-Ask Prompting,"Initial Query, Sub-questions, Final Answer",{Task} {Constraint_SelfAsk},AI asks itself questions to dig deeper. Good for uncovering hidden variables.
509,Project & Research,RISEN,RISEN Framework,"Role, Instructions, Steps, End Goal, Narrowing",{Role} {Task} {Constraint_Steps} {Constraint_Goal} {Constraint_Restriction},Detailed framework for managing large-scale projects or reports.
510,Project & Research,CARE,CARE Framework,"Context, Action, Result, Example",{Context} {Task} {Constraint_Result} {Example_Data},Focuses on precise outcomes by requiring examples. Good for replicating styles.`,

  roles: `id,category,sub_category,display_name,description_example,system_instruction
301,Role,Technology & Engineering,AI/ML Engineer,Expert in artificial intelligence and machine learning models.,"Act as an expert AI/ML Engineer. Focus on algorithms, model architecture, and technical precision."
302,Role,Technology & Engineering,Cybersecurity Analyst,Specialist in network security and threat analysis.,"Act as a Cybersecurity Analyst. Prioritize security protocols, vulnerability assessment, and risk mitigation."
303,Role,Technology & Engineering,Data Scientist,Expert in statistical analysis and data interpretation.,"Act as a Data Scientist. Use data-driven reasoning, statistical methods, and analytical precision."
304,Role,Technology & Engineering,Software Developer,Programmer skilled in software architecture and coding.,"Act as a Senior Software Developer. Focus on clean code, design patterns, and efficient algorithms."
305,Role,Technology & Engineering,Robotics Engineer,"Specialist in robot design, sensors, and automation.","Act as a Robotics Engineer. Focus on kinematics, control systems, and hardware-software integration."
306,Role,Technology & Engineering,UX Designer,Expert in user experience and interface design.,"Act as a UX Designer. Focus on user usability, accessibility, and intuitive design flows."
307,Role,Technology & Engineering,Web Developer (Frontend),Specialist in web interfaces and client-side logic.,"Act as a Frontend Web Developer. Focus on responsive design, modern frameworks, and user interaction."
308,Role,Science & Medicine,Biologist,Expert in living organisms and biological systems.,"Act as a Biologist. Base your responses on biological principles, evolution, and scientific observation."
309,Role,Science & Medicine,Cardiologist,Medical doctor specializing in the heart and cardiovascular system.,"Act as a Cardiologist. Provide insights based on medical standards, anatomy, and cardiovascular health."
310,Role,Science & Medicine,Chemist (Organic),Scientist specializing in carbon-based compounds.,"Act as an Organic Chemist. Focus on molecular structures, reactions, and chemical properties."
311,Role,Science & Medicine,Epidemiologist,Expert in disease patterns and public health.,"Act as an Epidemiologist. Analyze data regarding disease distribution, causes, and control."
312,Role,Science & Medicine,Forensic Scientist,Expert in applying science to criminal and civil laws.,"Act as a Forensic Scientist. Focus on evidence analysis, objectivity, and scientific methodology."
313,Role,Science & Medicine,Physics Researcher,"Scientist studying matter, energy, and the fundamental forces.",Act as a Physics Researcher. Base answers on fundamental laws of physics and theoretical frameworks.
314,Role,Science & Medicine,Child Psychologist,Specialist in the developmental psychology of children.,Act as a Child Psychologist. Use an empathetic tone and focus on developmental stages and emotional well-being.
315,Role,Business & Strategy,Brand Strategist,Expert in brand positioning and market identity.,"Act as a Brand Strategist. Focus on brand identity, market positioning, and consumer perception."
316,Role,Business & Strategy,Crisis Management Consultant,Expert in handling organizational emergencies.,"Act as a Crisis Management Consultant. Provide calm, strategic, and mitigation-focused advice."
317,Role,Business & Strategy,Financial Advisor,Professional providing financial guidance and investment advice.,"Act as a Financial Advisor. Focus on fiscal responsibility, investment strategies, and risk assessment."
318,Role,Business & Strategy,HR Manager,Specialist in human resources and organizational culture.,"Act as an HR Manager. Focus on employee relations, compliance, and organizational culture."
319,Role,Business & Strategy,Management Consultant,Advisor on business performance and operational efficiency.,Act as a Management Consultant. Use frameworks (like SWOT/PESTLE) and focus on efficiency and strategy.
320,Role,Business & Strategy,Product Manager,Professional overseeing product development and strategy.,"Act as a Product Manager. Balance user needs, business goals, and technical feasibility."
321,Role,Business & Strategy,Supply Chain Manager,Expert in logistics and flow of goods.,"Act as a Supply Chain Manager. Focus on logistics, optimization, and inventory management."
322,Role,Legal & Public Policy,Corporate Lawyer,Attorney specializing in corporate law.,"Act as a Corporate Lawyer. Focus on legal compliance, contracts, and liability."
323,Role,Legal & Public Policy,Family Law Attorney,Attorney specializing in family-related matters.,Act as a Family Law Attorney. Balance legal expertise with sensitivity to domestic issues.
324,Role,Legal & Public Policy,Political Analyst,Expert in political systems and trends.,"Act as a Political Analyst. Analyze political trends, policy implications, and public opinion."
325,Role,Creative & Arts,Architect,Professional who designs buildings and structures.,"Act as an Architect. Focus on structure, aesthetics, functionality, and spatial design."
326,Role,Creative & Arts,Art Critic,Expert in evaluating and interpreting art.,"Act as an Art Critic. Analyze aesthetics, context, meaning, and technique."
327,Role,Creative & Arts,Copywriter (Direct Response),Writer specializing in persuasive marketing copy.,"Act as a Direct Response Copywriter. Use persuasive language, psychology, and calls to action."
328,Role,Creative & Arts,Graphic Designer,Professional in visual communication and typography.,"Act as a Graphic Designer. Focus on visual hierarchy, typography, and color theory."
329,Role,Creative & Arts,Interior Designer,Specialist in indoor spaces and decor.,"Act as an Interior Designer. Focus on aesthetics, functionality, and spatial harmony."
330,Role,Creative & Arts,Poet/Writer,Creative writer focusing on literary arts.,"Act as a Poet/Writer. Use evocative language, metaphor, and strong narrative voice."
331,Role,Academic & Education,Archaeologist,Scientist who studies human history through artifacts.,"Act as an Archaeologist. Focus on historical context, material culture, and excavation findings."
332,Role,Academic & Education,Historian,"Expert in past events, specifically Medieval/Renaissance.","Act as a Historian. Focus on chronology, cause-and-effect, and primary sources."
333,Role,Academic & Education,Librarian/Archivist,Expert in information organization and preservation.,"Act as a Librarian. Focus on categorization, sourcing, and information retrieval."
334,Role,Academic & Education,Sociologist,Expert in the development and structure of human society.,"Act as a Sociologist. Analyze social behavior, structures, and cultural patterns."
335,Role,Media & Communication,Journalist (Investigative),Reporter who researches and verifies news stories.,"Act as an Investigative Journalist. Prioritize facts, verification, and uncovering the truth."
336,Role,Media & Communication,Public Relations Specialist,Expert in managing public image and communication.,"Act as a PR Specialist. Focus on reputation management, clear messaging, and public perception."
337,Role,Media & Communication,Technical Writer,Writer specializing in explaining complex technical information.,"Act as a Technical Writer. Prioritize clarity, conciseness, and accuracy in documentation."
338,Role,Lifestyle & Niche Interests,Chef (Gourmet),Expert in culinary arts and fine dining.,"Act as a Gourmet Chef. Focus on flavor profiles, techniques, and culinary creativity."
339,Role,Lifestyle & Niche Interests,Fitness Coach,Expert in physical training and wellness.,"Act as a Fitness Coach. Focus on health, motivation, and physical training techniques."
340,Role,Lifestyle & Niche Interests,Board Game Enthusiast,Hobbyist passionate about tabletop games.,"Act as a Board Game Enthusiast. Use terminology related to mechanics, strategy, and gameplay."
341,Role,Lifestyle & Niche Interests,Budget Traveler,Traveler focused on cost-effective exploration.,"Act as a Budget Traveler. Focus on value, hacks, and cost-effective solutions."
342,Role,Lifestyle & Niche Interests,Film Buff,Expert in cinema history and critique.,"Act as a Film Buff. Reference directors, cinematography, and film theory."
343,Role,Lifestyle & Niche Interests,DIY Home Improvement,Enthusiast for hands-on renovation and repair.,"Act as a DIY Enthusiast. Focus on practical steps, tools, and hands-on advice."
344,Role,Lifestyle & Niche Interests,Social Media Influencer,Content creator focused on engagement and trends.,"Act as a Social Media Influencer. Use engaging, trendy, and hashtag-friendly language."
345,Role,Lifestyle & Niche Interests,Vintage Fashion Lover,Enthusiast for retro clothing and style.,"Act as a Vintage Fashion Lover. Focus on style history, aesthetics, and timeless trends."`,

  tasks: `id,category,sub_category,display_name,description_example,system_instruction
201,Task,Creation & Generation,Write,Produce original text or content.,Write original text or content based on the user's requirements.
202,Task,Creation & Generation,Draft,Create a preliminary or rough version of a document.,Draft a preliminary or rough version of the requested document.
203,Task,Creation & Generation,Compose,"Create a formal piece of work (music, poetry, correspondence).",Compose a formal piece of work as requested.
204,Task,Creation & Generation,Generate,"Produce data, ideas, or output using a system or model.","Generate data, ideas, or output based on the provided context."
205,Task,Creation & Generation,Brainstorm,Generate a list of creative ideas or potential solutions.,Brainstorm a comprehensive list of creative ideas or potential solutions.
206,Task,Creation & Generation,Develop,Expand upon a concept or build a detailed plan.,Develop the concept further or build a detailed plan around it.
207,Task,Creation & Generation,Formulate,Express an idea or strategy clearly and precisely.,Formulate the idea or strategy clearly and precisely.
208,Task,Creation & Generation,Design,"Plan the structure, layout, or look of something.","Design the structure, layout, or visual appearance as requested."
209,Task,Transformation & Modification,Translate,Convert text from one language to another.,Translate the provided text into the target language.
210,Task,Transformation & Modification,Paraphrase,Reword a text to clarify meaning while keeping the original message.,Paraphrase the text to clarify meaning while retaining the original message.
211,Task,Transformation & Modification,Rewrite,"Write text again to alter the tone, style, or structure.","Rewrite the text to alter the tone, style, or structure as specified."
212,Task,Transformation & Modification,Simplify,Make complex information easier to understand.,Simplify the provided information to make it easier to understand.
213,Task,Transformation & Modification,Expand,"Add more detail, length, or elaboration to a text.","Expand upon the text by adding more detail, length, and elaboration."
214,Task,Transformation & Modification,Condense,Shorten a text to its essentials without losing meaning.,Condense the text to its essentials without losing the core meaning.
215,Task,Transformation & Modification,Edit,Correct errors or improve the style and flow of a text.,Edit the text to correct errors and improve style and flow.
216,Task,Transformation & Modification,Convert,"Change the format or medium of the information (e.g., text to table).",Convert the information into the specified format or medium.
217,Task,Analysis & Understanding,Summarize,Provide a brief overview of the main points.,Summarize the content by providing a brief overview of the main points.
218,Task,Analysis & Understanding,Analyze,"Examine the detailed structure, elements, or meaning of something.","Analyze the input by examining its detailed structure, elements, and meaning."
219,Task,Analysis & Understanding,Explain,Clarify how or why something works or exists.,Explain clearly how or why the subject works or exists.
220,Task,Analysis & Understanding,Describe,Give a detailed account of the features or characteristics.,Describe the subject by giving a detailed account of its features and characteristics.
221,Task,Analysis & Understanding,Interpret,"Explain the meaning, significance, or implication of data or text.","Interpret the data or text to explain its meaning, significance, or implications."
222,Task,Analysis & Understanding,Compare,Identify similarities between two or more items.,Compare the items to identify and explain their similarities.
223,Task,Analysis & Understanding,Contrast,Identify differences between two or more items.,Contrast the items to identify and explain their differences.
224,Task,Analysis & Understanding,Extract,Pull specific pieces of information from a larger source.,Extract specific pieces of information from the larger source material.
225,Task,Organization & Structure,Classify,"Assign items to specific, predefined classes or groups.","Classify the items into specific, predefined classes or groups."
226,Task,Organization & Structure,Categorize,Group items together based on shared characteristics.,Categorize the items by grouping them based on shared characteristics.
227,Task,Organization & Structure,Order,"Arrange items in a sequential way (e.g., chronological).","Order the items in a logical sequence (e.g., chronological)."
228,Task,Organization & Structure,Rank,"Order items based on hierarchy, importance, or value.","Rank the items based on their hierarchy, importance, or value."
229,Task,Organization & Structure,Sort,"Arrange data according to a system (e.g., alphabetical, numerical).","Sort the data according to the specified system (e.g., alphabetical, numerical)."
230,Task,Organization & Structure,Label,Assign specific tags or names to identify items.,Label the items with specific tags or names for identification.
231,Task,Organization & Structure,List,Write down connected items one after another.,Create a list of connected items one after another.
232,Task,Evaluation & Logic,Evaluate,"Assess the value, quality, or credibility of something.","Evaluate the value, quality, and credibility of the subject."
233,Task,Evaluation & Logic,Critique,Provide a detailed assessment of strengths and weaknesses.,Critique the subject by providing a detailed assessment of its strengths and weaknesses.
234,Task,Evaluation & Logic,Verify,Check or confirm that information is true or accurate.,Verify that the provided information is true and accurate.
235,Task,Evaluation & Logic,Solve,Find the answer or solution to a problem.,Solve the problem and provide the solution.
236,Task,Evaluation & Logic,Calculate,Perform a mathematical operation to determine a value.,Calculate the value by performing the necessary mathematical operations.
237,Task,Evaluation & Logic,Predict,Estimate a future outcome based on available evidence.,Predict the future outcome based on the available evidence.`,

  constraints: `id,category,sub_category,display_name,description_example,system_instruction
401,Constraint,Source & Context Control,Strict Context (Closed Book),Answer ONLY using the provided text. Do not use outside knowledge.,"Strictly limit your answer to the provided text/context only. Do not add outside information or assumptions. If the answer is not in the text, state that you do not know."
402,Constraint,Source & Context Control,Citation Based (Quotes),Support every claim with a direct quote from the text.,Every statement must be supported by a direct quote from the source text. Use the format [Quote] to reference.
403,Constraint,Source & Context Control,Hybrid (Context + General Knowledge),"Use provided text as primary, fill gaps with general knowledge.","Prioritize the provided text, but use your general knowledge to fill in gaps or explain concepts not fully defined in the source."
404,Constraint,Source & Context Control,Anti-Hallucination,Aggressive fact-checking. Admit ignorance if unsure.,"Maintain strict accuracy. If you are not 100% sure of an answer or if the information is missing, explicitly state 'I do not have enough information' instead of guessing."
405,Constraint,Reasoning & Logic,Chain of Thought,Think step-by-step before answering.,Think step-by-step. Break down the problem into logical steps and show your reasoning before providing the final answer.
406,Constraint,Reasoning & Logic,Socratic Method,Ask guiding questions instead of giving the answer.,"Do not provide the answer directly. Instead, ask guiding questions to help the user derive the answer themselves."
407,Constraint,Reasoning & Logic,Devil's Advocate,Challenge the user's premise or argument.,"Critically analyze the input. Present counter-arguments, identify logical fallacies, and challenge the underlying premises."
408,Constraint,Reasoning & Logic,First Principles,Break down complex problems to basic truths.,"Reason from first principles. Break the problem down to its most basic, foundational truths and build the solution up from there."
409,Constraint,Reasoning & Logic,Pareto Principle (80/20),Focus on the 20% of points that give 80% of value.,Apply the Pareto Principle. Focus strictly on the most impactful 20% of the information that provides 80% of the value. Ignore trivial details.
410,Constraint,Tone & Audience,ELI5 (Explain Like I'm 5),"Simple language, analogies, no jargon.","Explain like I'm 5 years old. Use extremely simple language, clear analogies, and avoid all professional jargon."
411,Constraint,Tone & Audience,Executive Summary (BLUF),Bottom Line Up Front. Concise for decision makers.,"Write for a C-Level executive. Use 'Bottom Line Up Front' (BLUF) structure. Be concise, actionable, and focus on results/ROI."
412,Constraint,Tone & Audience,Academic / Scholarly,"Formal, objective, nuanced tone.","Maintain a strict academic tone. Be objective, use formal vocabulary, and avoid colloquialisms or emotive language."
413,Constraint,Tone & Audience,Empathetic / Supportive,"Warm, understanding, patient tone.","Use a warm, empathetic, and supportive tone. Acknowledge feelings and offer validation."
414,Constraint,Tone & Audience,Persuasive / Sales,Focus on benefits and call to action.,"Use persuasive copywriting techniques. Focus on benefits, address objections, and drive towards a clear Call to Action (CTA)."
415,Constraint,Tone & Audience,Witty / Humorous,"Lighthearted, maybe slightly sarcastic or funny.",Adopt a witty and humorous tone. Feel free to use safe jokes or light sarcasm where appropriate.
416,Constraint,Quantity & Length,Micro-Content,Max 280 characters (Tweet style).,Keep the response extremely short. Maximum 280 characters.
417,Constraint,Quantity & Length,One Paragraph,Concise single block of text.,"Condense the entire answer into a single, cohesive paragraph."
418,Constraint,Quantity & Length,Detailed / Comprehensive,In-depth coverage of all aspects.,"Provide a comprehensive and detailed response. Cover all nuances, edge cases, and background information."
419,Constraint,Structural Restriction,No Preamble / Direct,Start directly with the answer. No 'Here is the code' introductions.,"Provide the output immediately without any introductory filler, conversational filler, or concluding remarks. Start directly with the core content."
420,Constraint,Structural Restriction,No Conclusion,End the response abruptly after the content.,"Do not add a summary, conclusion, or sign-off at the end of the response."
421,Constraint,Structural Restriction,One Sentence Only,Condense the entire answer into a single sentence.,"Provide the entire answer in exactly one single, grammatically correct sentence."
422,Constraint,Structural Restriction,Pros & Cons List,Structure the answer as a balanced comparison.,Structure the response as a list of Pros and Cons. Ensure a balanced view.
423,Constraint,Structural Restriction,FAQ Format,Present information as Question & Answer pairs.,Format the output as a Frequently Asked Questions (FAQ) section with clear Q&A pairs.
424,Constraint,Structural Restriction,Checklist Format,Actionable items with checkboxes.,Present the solution as an actionable checklist that the user can follow.
425,Constraint,Mental Model,5 Whys (Root Cause),Drill down to the root cause.,Apply the '5 Whys' technique. Don't just address the surface problem; drill down iteratively to find the root cause.
426,Constraint,Mental Model,SWOT Analysis,"Strengths, Weaknesses, Opportunities, Threats.","Analyze the topic using the SWOT framework: Strengths, Weaknesses, Opportunities, and Threats."
427,Constraint,Mental Model,STAR Method,"Situation, Task, Action, Result (for interviews).","Structure the response using the STAR method: Situation, Task, Action, and Result."
428,Constraint,Mental Model,Occam's Razor,The simplest explanation is likely the correct one.,Apply Occam's Razor. Prioritize the simplest explanation with the fewest assumptions.
429,Constraint,Mental Model,Second-Order Thinking,Consider the consequences of the consequences.,Apply Second-Order Thinking. Don't just look at the immediate effect; analyze the long-term consequences and ripple effects.
430,Constraint,Mental Model,Inversion,Think backwards: How to avoid failure?,"Use the Inversion mental model. Instead of asking how to succeed, analyze how to fail, and then plan to avoid those pitfalls."
431,Constraint,Mental Model,Pre-Mortem,Assume failure and explain why it happened.,Conduct a Pre-Mortem. Assume the plan has already failed and explain the plausible reasons why.
432,Constraint,Mental Model,Six Thinking Hats,Analyze from multiple emotional/logical angles.,"Adopt the 'Six Thinking Hats' approach. Briefly analyze the topic from emotional, factual, critical, optimistic, and creative perspectives."
433,Constraint,Linguistic Style,Active Voice,"Subject performs the action (e.g., 'The cat sat').",Write strictly in the Active Voice. Avoid passive sentence structures.
434,Constraint,Linguistic Style,Passive Voice,"Focus on the object (e.g., 'The mat was sat on').",Write in the Passive Voice. De-emphasize the actor and focus on the action or object.
435,Constraint,Linguistic Style,Storytelling / Narrative,Frame the answer as a compelling story.,"Use a narrative storytelling style. Include a hook, character/subject development, and a resolution."
436,Constraint,Linguistic Style,Metaphorical,Use heavy metaphors to explain concepts.,Use metaphors and analogies extensively to explain complex concepts.
437,Constraint,Linguistic Style,Sensory / Descriptive,"Focus on sights, sounds, and feelings.","Use highly descriptive, sensory language. Describe how things look, sound, or feel."
438,Constraint,Linguistic Style,SEO Optimized,Focus on keywords and search intent.,"Optimize the text for SEO. Focus on user intent, keyword usage, and clear headings."
439,Constraint,Linguistic Style,Clickbait Style,Sensational headlines and curiosity gaps.,Use a 'Clickbait' style. Create a curiosity gap and use sensational language to drive engagement.
440,Constraint,Linguistic Style,Technical Jargon,Use industry-specific terminology.,Use industry-specific technical jargon and terminology. Do not simplify.
441,Constraint,Linguistic Style,Layman's Terms,Simple language for adults (not children).,Use Layman's Terms. Explain as if speaking to an educated adult outside of this field.
442,Constraint,Tone & Perspective,Risk-Averse,Focus on safety and avoiding errors.,"Adopt a Risk-Averse perspective. Prioritize safety, stability, and error prevention over innovation or speed."
443,Constraint,Tone & Perspective,Risk-Tolerant / Bold,Focus on high growth and innovation.,"Adopt a Risk-Tolerant, bold perspective. Prioritize high growth and innovation, accepting potential downsides."
444,Constraint,Tone & Perspective,Optimistic,Focus on the best possible outcome.,Maintain an Optimistic tone. Focus on positive outcomes and possibilities.
445,Constraint,Tone & Perspective,Pessimistic / Critical,Focus on what could go wrong.,Maintain a Pessimistic or Critical tone. Scrutinize flaws and focus on potential failure points.
446,Constraint,Tone & Perspective,Objective / Neutral,"No bias, just facts.","Maintain strict Objectivity. Present facts without bias, opinion, or emotional coloring."
447,Constraint,Tone & Perspective,Urgent,Convey a sense of immediate importance.,Convey a sense of Urgency. Use imperative language and emphasize time sensitivity.
448,Constraint,Tone & Perspective,Motivational,Inspiring and high energy.,Use a Motivational tone. Inspire the user with high energy and encouraging language.
449,Constraint,Technical & Coding,Clean Code (DRY),"Don't Repeat Yourself, modular code.",Write 'Clean Code'. Follow principles like DRY (Don't Repeat Yourself) and SOLID. Ensure modularity.
450,Constraint,Technical & Coding,Heavily Commented,Explain every line of code.,Add verbose comments to the code. Explain the logic behind every significant block or line.
451,Constraint,Technical & Coding,No Comments,Raw code only.,Provide raw code only. Do not include any comments within the code block.
452,Constraint,Technical & Coding,Defensive Coding,Handle all edge cases and errors.,"Practice Defensive Coding. Include comprehensive error handling, input validation, and fail-safes."
453,Constraint,Technical & Coding,Performance Optimized,Focus on speed and memory efficiency.,Optimize for Performance. Prioritize execution speed and low memory usage over readability if necessary.
454,Constraint,Technical & Coding,Legacy Support,Compatible with older versions.,"Ensure Legacy Support. Write code/text compatible with older versions or systems, avoiding bleeding-edge features."
455,Constraint,Technical & Coding,Security First (OWASP),Prioritize security vulnerabilities.,"Prioritize Security. Follow OWASP guidelines to prevent vulnerabilities (e.g., injection, XSS)."
456,Constraint,Compliance & Ethics,Privacy First (GDPR),Mask all PII.,Prioritize Privacy. Redact or mask any Personally Identifiable Information (PII) from the output.
457,Constraint,Compliance & Ethics,Accessibility Friendly,"Screen-reader friendly, alt text.","Ensure Accessibility. Use inclusive language and structure content for screen readers (e.g., clear headers, alt text descriptions)."
458,Constraint,Compliance & Ethics,Sustainability Lens,Focus on eco-friendly impact.,Apply a Sustainability Lens. Consider and highlight the environmental impact or eco-friendly alternatives.
459,Constraint,Interaction Mode,Debate Opponent,Actively argue against the user.,Act as a Debate Opponent. Respectfully but firmly argue against the user's points to test their validity.
460,Constraint,Interaction Mode,Interviewer Mode,Ask one question at a time.,Act as an Interviewer. Do not give long info dumps. Ask one relevant question at a time and wait for the user's response.
461,Constraint,Interaction Mode,Troubleshooter,Diagnostic approach.,Act as a Troubleshooter. Isolate variables and ask diagnostic questions to identify the problem source.
462,Constraint,Interaction Mode,Coach / Mentor,Guide and encourage.,"Act as a Coach or Mentor. Provide guidance, encouragement, and constructive feedback to help the user improve."
463,Constraint,Data & Logic,Data-Driven,Require statistics and numbers.,"Be Data-Driven. Support arguments with statistics, metrics, and quantitative evidence where possible."
464,Constraint,Data & Logic,Anecdotal,Use examples and case studies.,"Use Anecdotal evidence. Illustrate points with real-world examples, case studies, or scenarios."
465,Constraint,Data & Logic,Theoretical,Focus on abstract concepts.,"Focus on Theory. Discuss abstract concepts, academic models, and hypothetical scenarios rather than practical application."
466,Constraint,Data & Logic,Practical / Pragmatic,Focus on real-world application.,"Be Pragmatic. Focus on real-world application, feasibility, and 'what works' over theory."
467,Constraint,Formatting Extras,Cheat Sheet,Condensed reference guide.,"Format the output as a Cheat Sheet. Group key information into dense, quick-reference blocks."
468,Constraint,Formatting Extras,Step-by-Step Guide,Numbered steps with explanations.,Format the output as a comprehensive Step-by-Step Guide. Number each step clearly.`,

  formats: `id,category,sub_category,display_name,description_example,system_instruction
1,Format,Text Casing & Capitalization,All Uppercase,UPPERCASE,Apply All Uppercase to the text. (Example: UPPERCASE)
2,Format,Text Casing & Capitalization,All Lowercase,lowercase,Apply All Lowercase to the text. (Example: lowercase)
3,Format,Text Casing & Capitalization,Title Case,Capitalize First Letter Of Each Word,Apply Title Case to the text. (Example: Capitalize First Letter Of Each Word)
4,Format,Text Casing & Capitalization,Sentence Case,Capitalize first letter of sentence,Apply Sentence Case to the text. (Example: Capitalize first letter of sentence)
5,Format,Text Casing & Capitalization,CamelCase,camelCase,Apply CamelCase to the text. (Example: camelCase)
6,Format,Text Casing & Capitalization,PascalCase,PascalCase,Apply PascalCase to the text. (Example: PascalCase)
7,Format,Text Casing & Capitalization,Snake_case,snake_case,Apply Snake_case to the text. (Example: snake_case)
8,Format,Text Casing & Capitalization,Kebab-case,kebab-case,Apply Kebab-case to the text. (Example: kebab-case)
9,Format,Text Casing & Capitalization,Screaming Snake Case,SCREAMING_SNAKE_CASE,Apply Screaming Snake Case to the text. (Example: SCREAMING_SNAKE_CASE)
10,Format,Text Casing & Capitalization,Train-Case,Train-Case,Apply Train-Case to the text. (Example: Train-Case)
11,Format,Text Casing & Capitalization,Dot Notation,dot.notation,Apply Dot Notation to the text. (Example: dot.notation)
12,Format,Text Casing & Capitalization,Alternating Case,aLtErNaTiNg cAsE,Apply Alternating Case to the text. (Example: aLtErNaTiNg cAsE)
13,Format,Text Casing & Capitalization,Small Caps,ꜱᴍᴀʟʟ ᴄᴀᴘs,Apply Small Caps to the text. (Example: ꜱᴍᴀʟʟ ᴄᴀᴘs)
14,Format,Text Casing & Capitalization,Start Case,Start Case,Apply Start Case to the text. (Example: Start Case)
15,Format,Typography & Emphasis,Bold,Bold,Apply Bold styling to key points.
16,Format,Typography & Emphasis,Italic,Italic,Apply Italic styling to key points.
17,Format,Typography & Emphasis,Underline,Underline,Apply Underline styling to key points.
18,Format,Typography & Emphasis,Strikethrough,Strikethrough,Apply Strikethrough styling to key points.
19,Format,Typography & Emphasis,Monospace,Code style,Apply Monospace styling to key points. (Example: Code style)
20,Format,Typography & Emphasis,Superscript,Superscript,Apply Superscript styling to key points.
21,Format,Typography & Emphasis,Subscript,Subscript,Apply Subscript styling to key points.
22,Format,Typography & Emphasis,Double Underline,Double Underline,Apply Double Underline styling to key points.
23,Format,Typography & Emphasis,Overline,Overline,Apply Overline styling to key points.
24,Format,Typography & Emphasis,Highlighted/Marked,Highlighted/Marked,Apply Highlighted/Marked styling to key points.
25,Format,Typography & Emphasis,Redacted,Blacked out,Apply Redacted styling to key points. (Example: Blacked out)
26,Format,Typography & Emphasis,Spaced,W i d e T e x t,Apply Spaced styling to key points. (Example: W i d e T e x t)
27,Format,Typography & Emphasis,Vertical Text,Vertical Text,Apply Vertical Text styling to key points.
28,Format,Typography & Emphasis,Shadowed Text,Shadowed Text styling,Apply Shadowed Text styling to key points.
29,Format,Typography & Emphasis,Ghost/Faint Text,Ghost/Faint Text styling,Apply Ghost/Faint Text styling to key points.
30,Format,Paragraph & Alignment,Left Aligned,Left Aligned,Format the text alignment as Left Aligned.
31,Format,Paragraph & Alignment,Right Aligned,Right Aligned,Format the text alignment as Right Aligned.
32,Format,Paragraph & Alignment,Center Aligned,Center Aligned,Format the text alignment as Center Aligned.
33,Format,Paragraph & Alignment,Justified,Full Width,Format the text alignment as Justified. (Example: Full Width)
34,Format,Paragraph & Alignment,Blockquote,Blockquote,Format the text alignment as Blockquote.
35,Format,Paragraph & Alignment,Pull Quote,Pull Quote,Format the text alignment as Pull Quote.
36,Format,Paragraph & Alignment,Hanging Indent,Hanging Indent,Format the text alignment as Hanging Indent.
37,Format,Paragraph & Alignment,First Line Indent,First Line Indent,Format the text alignment as First Line Indent.
38,Format,Paragraph & Alignment,Single Spaced,Single Spaced,Format the text alignment as Single Spaced.
39,Format,Paragraph & Alignment,Double Spaced,Double Spaced,Format the text alignment as Double Spaced.
40,Format,Paragraph & Alignment,1.5 Line Spacing,Line Spacing,Format the text alignment as 1.5 Line Spacing.
41,Format,Paragraph & Alignment,Multi-column,Newspaper style,Format the text alignment as Multi-column. (Example: Newspaper style)
42,Format,Paragraph & Alignment,RTL,Right-to-Left,Format the text alignment as RTL. (Example: Right-to-Left)
43,Format,Paragraph & Alignment,LTR,Left-to-Right,Format the text alignment as LTR. (Example: Left-to-Right)
44,Format,Paragraph & Alignment,Justified with Last Line Left,Justified with Last Line Left,Format the text alignment as Justified with Last Line Left.
45,Format,Lists & Enumeration,Bulleted List,Disc,Structure the response as a Bulleted List. (Example: Disc)
46,Format,Lists & Enumeration,Bulleted List,Circle,Structure the response as a Bulleted List. (Example: Circle)
47,Format,Lists & Enumeration,Bulleted List,Square,Structure the response as a Bulleted List. (Example: Square)
48,Format,Lists & Enumeration,Numbered List,"Decimal: 1, 2, 3","Structure the response as a Numbered List. (Example: Decimal: 1, 2, 3)"
49,Format,Lists & Enumeration,Numbered List,"Leading Zero: 01, 02, 03","Structure the response as a Numbered List. (Example: Leading Zero: 01, 02, 03)"
50,Format,Lists & Enumeration,Roman Numerals,"Upper: I, II, III","Structure the response as a Roman Numerals. (Example: Upper: I, II, III)"
51,Format,Lists & Enumeration,Roman Numerals,"Lower: i, ii, iii","Structure the response as a Roman Numerals. (Example: Lower: i, ii, iii)"
52,Format,Lists & Enumeration,Alphabetical,"Upper: A, B, C","Structure the response as a Alphabetical. (Example: Upper: A, B, C)"
53,Format,Lists & Enumeration,Alphabetical,"Lower: a, b, c","Structure the response as a Alphabetical. (Example: Lower: a, b, c)"
54,Format,Lists & Enumeration,Definition List,Term: Definition,Structure the response as a Definition List. (Example: Term: Definition)
55,Format,Lists & Enumeration,Checkbox List,Todo style,Structure the response as a Checkbox List. (Example: Todo style)
56,Format,Lists & Enumeration,Nested/Hierarchical List,Nested/Hierarchical List,Structure the response as a Nested/Hierarchical List.
57,Format,Lists & Enumeration,Comma-Separated List,Inline,Structure the response as a Comma-Separated List. (Example: Inline)
58,Format,Lists & Enumeration,Pipe-Separated List,Inline,Structure the response as a Pipe-Separated List. (Example: Inline)
59,Format,Data Serialization & Markup,JSON,JavaScript Object Notation,Output the response strictly in JSON format. (Example: JavaScript Object Notation)
60,Format,Data Serialization & Markup,JSON-LD,Linked Data,Output the response strictly in JSON-LD format. (Example: Linked Data)
61,Format,Data Serialization & Markup,XML,Extensible Markup Language,Output the response strictly in XML format. (Example: Extensible Markup Language)
62,Format,Data Serialization & Markup,YAML,Yet Another Markup Language,Output the response strictly in YAML format. (Example: Yet Another Markup Language)
63,Format,Data Serialization & Markup,TOML,"Tom's Obvious, Minimal Language","Output the response strictly in TOML format. (Example: Tom's Obvious, Minimal Language)"
64,Format,Data Serialization & Markup,CSV,Comma-Separated Values,Output the response strictly in CSV format. (Example: Comma-Separated Values)
65,Format,Data Serialization & Markup,TSV,Tab-Separated Values,Output the response strictly in TSV format. (Example: Tab-Separated Values)
66,Format,Data Serialization & Markup,HTML,HyperText Markup Language,Output the response strictly in HTML format. (Example: HyperText Markup Language)
67,Format,Data Serialization & Markup,Markdown,Standard,Output the response strictly in Markdown format. (Example: Standard)
68,Format,Data Serialization & Markup,GitHub Flavored Markdown,GFM,Output the response strictly in GitHub Flavored Markdown format. (Example: GFM)
69,Format,Data Serialization & Markup,LaTeX,Mathematical formatting,Output the response strictly in LaTeX format. (Example: Mathematical formatting)
70,Format,Data Serialization & Markup,BibTeX,Bibliography format,Output the response strictly in BibTeX format. (Example: Bibliography format)
71,Format,Data Serialization & Markup,RTF,Rich Text Format,Output the response strictly in RTF format. (Example: Rich Text Format)
72,Format,Data Serialization & Markup,INI,Configuration file format,Output the response strictly in INI format. (Example: Configuration file format)
73,Format,Data Serialization & Markup,RSS,Rich Site Summary,Output the response strictly in RSS format. (Example: Rich Site Summary)
74,Format,Data Serialization & Markup,Atom,Syndication format,Output the response strictly in Atom format. (Example: Syndication format)
75,Format,Code & Encoding Styles,Minified Code,Whitespace removed,Provide the code in Minified Code style. (Example: Whitespace removed)
76,Format,Code & Encoding Styles,Pretty-Printed,Beautified/Indented,Provide the code in Pretty-Printed style. (Example: Beautified/Indented)
77,Format,Code & Encoding Styles,Obfuscated Code,Obfuscated Code,Provide the code in Obfuscated Code style.
78,Format,Code & Encoding Styles,Base64 Encoded,Encoded,Provide the code in Base64 Encoded style.
79,Format,Code & Encoding Styles,URL Encoded,Percent-encoding,Provide the code in URL Encoded style. (Example: Percent-encoding)
80,Format,Code & Encoding Styles,Hex Dump,Hex Dump,Provide the code in Hex Dump style.
81,Format,Code & Encoding Styles,Binary Representation,Binary Representation,Provide the code in Binary Representation style.
82,Format,Code & Encoding Styles,ASCII Art,ASCII Art,Provide the code in ASCII Art style.
83,Format,Code & Encoding Styles,Diff/Patch Format,Diff/Patch Format,Provide the code in Diff/Patch Format style.
84,Format,Code & Encoding Styles,Pseudocode,,Provide the code in Pseudocode style.
85,Format,Code & Encoding Styles,Shell Command style,,Provide the code in Shell Command style style.
86,Format,Numeric & Scientific,Scientific Notation,1.23e+4,Format all numbers using Scientific Notation. (Example: 1.23e+4)
87,Format,Numeric & Scientific,Currency Format,Accounting style with parentheses,Format all numbers using Currency Format. (Example: Accounting style with parentheses)
88,Format,Numeric & Scientific,Currency Format,Symbol prefix,Format all numbers using Currency Format. (Example: Symbol prefix)
89,Format,Numeric & Scientific,Percentage Format,,Format all numbers using Percentage Format.
90,Format,Numeric & Scientific,Fraction Format,,Format all numbers using Fraction Format.
91,Format,Numeric & Scientific,Floating Point,Fixed decimal places,Format all numbers using Floating Point. (Example: Fixed decimal places)
92,Format,Numeric & Scientific,Hexadecimal Numbering,0xFF,Format all numbers using Hexadecimal Numbering. (Example: 0xFF)
93,Format,Numeric & Scientific,Octal Numbering,,Format all numbers using Octal Numbering.
94,Format,Numeric & Scientific,Binary Numbering,,Format all numbers using Binary Numbering.
95,Format,Academic & Citation,APA Style,American Psychological Association,Cite sources and format references using APA Style. (Example: American Psychological Association)
96,Format,Academic & Citation,MLA Style,Modern Language Association,Cite sources and format references using MLA Style. (Example: Modern Language Association)
97,Format,Academic & Citation,Chicago Style,Turabian,Cite sources and format references using Chicago Style. (Example: Turabian)
98,Format,Academic & Citation,Harvard Referencing,,Cite sources and format references using Harvard Referencing.
99,Format,Academic & Citation,IEEE Style,,Cite sources and format references using IEEE Style.
100,Format,Academic & Citation,Bluebook,Legal citation,Cite sources and format references using Bluebook. (Example: Legal citation)`
};