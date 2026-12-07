// Keep IDs stable. See the README for the lesson and quiz fields.
const ERAS = ['Ancient', 'Medieval', 'Early Modern', 'Enlightenment', '19th Century', 'Contemporary'];
const LESSONS = [
  {
    id: 'plato', name: 'Plato', dates: 'c. 428–348 BCE', era: 'Ancient', place: 'Athens, Greece',
    title: 'Plato and the World of Forms', theme: 'Knowledge', minutes: 8, year: -380, date: 'c. 380 BCE', event: 'The Republic and the allegory of the cave',
    bio: 'An Athenian philosopher and student of Socrates, Plato wrote dialogues that put philosophical arguments in the mouths of characters. He founded the Academy, where Aristotle later studied.',
    summary: 'Follow the prisoner out of the cave and ask what makes knowledge different from opinion.',
    sections: [
      ['Shadows and education', 'In Republic VII, prisoners mistake shadows for the whole of reality. A freed prisoner painfully adjusts to the world outside. The story describes education as a reorientation of attention, from familiar appearances toward what makes them intelligible.'],
      ['Why posit Forms?', 'Two sticks can seem equal from one perspective and unequal from another. Yet we can judge them against a stable standard of equality. In the Phaedo, Socrates argues that such judgments point to a standard beyond the sensible examples. The Form of Equality is meant to explain that standard.'],
      ['Aristotle’s challenge', 'Even if a Form explains what equal things have in common, a further account is needed of how they participate in it. Aristotle objects that separating Forms from particular things makes it harder for them to explain change and how those things exist.']
    ],
    prompt: 'When you recognize an imperfect circle, what are you comparing it with?',
    reading: ['Republic, Book VII', 'Phaedo, 72e–77a'], related: ['aristotle', 'kant'],
    quiz: [
      ['What does the prisoner’s ascent illustrate?', ['Accumulating more examples of shadows', 'A reorientation toward what makes appearances intelligible', 'Rejecting every form of education'], 1, 'The ascent changes what the prisoner attends to and understands. More observations of the shadows alone would leave the basic mistake intact.'],
      ['What work is the Form of Equality supposed to do?', ['Explain the fixed standard used in judgments of equality', 'Identify the largest pair of sticks', 'Explain why all perceptions agree'], 0, 'A stable standard lets us notice that any particular equal-looking pair may fall short.']
    ]
  },
  {
    id: 'aristotle', name: 'Aristotle', dates: '384–322 BCE', era: 'Ancient', place: 'Stagira and Athens, Greece',
    title: 'Aristotle and the Good Life', theme: 'Ethics', minutes: 9, year: -350, date: 'c. 350 BCE', event: 'Flourishing in the Nicomachean Ethics',
    bio: 'Aristotle studied at Plato’s Academy, then founded the Lyceum. His surviving works explore logic, nature, politics, and the cultivation of character.',
    summary: 'Explore virtue, practical wisdom, and what it takes to flourish over a whole life.',
    sections: [
      ['A life of activity', 'Aristotle calls the highest human good eudaimonia, often translated as flourishing. He begins with the human function and argues that a good life involves exercising reason well, in accordance with virtue, over a complete life. Fortune and external goods can still affect how well that life goes.'],
      ['The mean and practical wisdom', 'Courage is a mean between cowardice and rashness. The right response depends on the person, the facts, and the stakes. Practice builds dispositions, while practical wisdom helps us judge what a particular situation calls for. A mathematical midpoint would give little guidance.'],
      ['A question about the function', 'The argument needs a bridge from a distinctively human activity to what makes a human life good. A critic can ask why distinctiveness should set the standard. Epicurus offers a different starting point by treating pleasure as the ultimate good and valuing prudent character for its role in securing it.']
    ],
    prompt: 'Think of a moment when the courageous choice depended on timing. What would a simple rule have missed?',
    reading: ['Nicomachean Ethics, Books I, II, and VI'], related: ['plato', 'epicurus', 'kant'],
    quiz: [
      ['How does Aristotle characterize flourishing?', ['A brief pleasant feeling', 'Activity in accordance with virtue across a life', 'A life independent of circumstances'], 1, 'Flourishing is an activity sustained across a life. Aristotle also recognizes the bearing of external conditions.'],
      ['How do we find the virtuous mean?', ['By always choosing the middle numerical amount', 'By following whichever feeling is strongest', 'By using practical wisdom to judge the circumstances'], 2, 'The mean is relative to the situation. Practical wisdom guides action where a fixed formula would be inadequate.']
    ]
  },
  {
    id: 'epicurus', name: 'Epicurus', dates: '341–270 BCE', era: 'Ancient', place: 'Samos and Athens, Greece',
    title: 'Epicurus and the Art of Living', theme: 'Ethics', minutes: 8, year: -306, date: '306 BCE', event: 'Epicurus establishes the Garden in Athens',
    bio: 'Epicurus founded the Garden, a community of study and friendship. Three letters and collections of sayings preserve central parts of his system, which links an atomist account of nature to a practical ethics.',
    summary: 'Explore a philosophy of friendship, simple pleasures, and freedom from unnecessary fear.',
    sections: [
      ['Pleasure as a steady condition', 'Epicurus treats pleasure as the good and gives a central place to freedom from bodily pain and mental disturbance. Some pleasures bring greater troubles in their wake, and some pains are worth accepting for the calm they make possible. Prudence compares those consequences.'],
      ['The discipline of desire', 'Hunger is a natural desire, and satisfying it is necessary. A taste for luxury can be natural without being necessary. The pursuit of limitless status depends on beliefs we can question. Asking which desires have a natural stopping point helps us recognize when enough really is enough. Friendship provides pleasure, trust, and a sense of security.'],
      ['Can death harm us?', 'Epicurus reasons that good and bad depend on sensation, death ends sensation, and therefore being dead cannot be an experienced harm. A deprivation objection challenges the first premise. Dying may be bad because it removes future goods, even if there will be nobody left to feel that loss.']
    ],
    prompt: 'Which of your desires has a natural stopping point? How would you tell?',
    reading: ['Letter to Menoeceus, §§124–132', 'Principal Doctrines, 3, 5, 27 and 29'], related: ['aristotle', 'spinoza'],
    quiz: [
      ['Why might Epicurus advise passing up a pleasure?', ['All pleasures are morally wrong', 'Some pleasures lead to greater distress', 'Pleasure matters only when it is rare'], 1, 'Epicurus evaluates choices by their consequences for pleasure and pain over time. A pleasant choice may come at too high a cost.'],
      ['What does the deprivation objection challenge?', ['The claim that death ends sensation', 'The claim that gardens encourage friendship', 'The claim that something must be felt to harm us'], 2, 'A person may lose future goods without experiencing the loss. This challenges the premise that harm requires sensation.']
    ]
  },
  {
    id: 'descartes', name: 'René Descartes', dates: '1596–1650', era: 'Early Modern', place: 'France and the Dutch Republic',
    title: 'Descartes and the Method of Doubt', theme: 'Knowledge', minutes: 10, year: 1641, date: '1641', event: 'Meditations on First Philosophy appears',
    bio: 'Descartes was a French philosopher and mathematician whose work on method, certainty, and the distinction between mind and body shaped early modern debates.',
    summary: 'Use radical doubt to discover what remains certain in the act of thinking.',
    sections: [
      ['A test for certainty', 'In the Meditations, dreams put ordinary perceptual beliefs in doubt. A hypothetical deceiver extends the test even to elementary reasoning. Descartes uses these possibilities to suspend belief temporarily and look for a foundation that survives the test.'],
      ['The thinking subject', 'Even if a deceiver misleads me about everything I represent, the deception requires that I exist while I am thinking. In the Second Meditation, the claim “I am, I exist” holds whenever I think it. The result leaves open what belongs to this thinking subject and how much else can be known.'],
      ['From certainty to dualism', 'Later Descartes argues that mind and body can exist separately because he can clearly and distinctly understand one apart from the other. This depends on a stronger account of clear and distinct perception. Princess Elisabeth presses a different difficulty: how can an unextended mind cause a physical limb to move?']
    ],
    prompt: 'What claim is confirmed by the attempt to doubt it? How much does that claim establish?',
    reading: ['Meditations on First Philosophy, I, II, and VI', 'Elisabeth to Descartes, 6 May 1643'], related: ['spinoza', 'quine', 'chalmers'],
    quiz: [
      ['Why does the deceiver fail to undermine “I exist” while I think it?', ['Deception requires a thinking subject', 'A deceiver cannot deceive about mathematics', 'The senses prove the deceiver is absent'], 0, 'Even universal deception would require someone to be deceived at the time of thinking.'],
      ['What additional claim is needed to get from distinct ideas of mind and body to separability?', ['Ideas are always caused by dreams', 'Clear and distinct perception can warrant a claim about what can exist separately', 'Thinking involves language'], 1, 'The inference requires a bridge from how mind and body can be conceived to what is metaphysically possible.']
    ]
  },
  {
    id: 'spinoza', name: 'Baruch Spinoza', dates: '1632–1677', era: 'Early Modern', place: 'Dutch Republic',
    title: 'Spinoza and the Freedom of Understanding', theme: 'Reality', minutes: 10, year: 1677, date: '1677', event: 'The Ethics is published posthumously',
    bio: 'Working in the Dutch Republic, Spinoza developed an account of God, nature, and human freedom organized in definitions, propositions, and demonstrations.',
    summary: 'Consider how understanding causes can make us freer in a world governed by necessity.',
    sections: [
      ['One substance', 'Spinoza holds that there is one infinite substance, God or Nature. Finite things are modes, ways this substance is expressed. Thought and extension are attributes through which humans understand the same reality. In Ethics II, a human mind is the idea of a human body.'],
      ['Action and passion', 'When we have only a partial grasp of causes, we are often acted upon by forces we do not understand. Adequate understanding can increase the extent to which an action follows from our own nature. This gives a sense to becoming freer even though events follow necessarily from nature.'],
      ['A disagreement over independence', 'Descartes treats thinking and extended substances as really distinct and must explain their interaction. On Spinoza’s view, the order of ideas and the order of things are the same order expressed under different attributes. The challenge shifts to explaining why these descriptions amount to perspectives on one substance.']
    ],
    prompt: 'Think of an emotion you understand better now. What difference does knowing its causes make?',
    reading: ['Ethics, I proposition 14, II propositions 7 and 13, and V proposition 3'], related: ['descartes', 'leibniz', 'epicurus'],
    quiz: [
      ['How many substances does Spinoza recognize?', ['One infinite substance', 'Two independent substances', 'One substance per person'], 0, 'Finite individuals are modes of the one infinite substance rather than self-standing substances.'],
      ['How can adequate ideas contribute to human freedom?', ['They suspend natural causes', 'They make past events contingent', 'They let us act with a better grasp of what determines us'], 2, 'Spinoza understands freedom in terms of activity and understanding within nature’s order.']
    ]
  },
  {
    id: 'leibniz', name: 'Gottfried Wilhelm Leibniz', dates: '1646–1716', era: 'Early Modern', place: 'German lands of the Holy Roman Empire',
    title: 'Leibniz and the Principle of Sufficient Reason', theme: 'Reality', minutes: 9, year: 1714, date: '1714', event: 'Leibniz writes the Monadology',
    bio: 'A German philosopher and mathematician, Leibniz developed an account of simple substances and argued that contingent truths call for sufficient reasons.',
    summary: 'Ask why there is something rather than nothing and what a complete explanation would require.',
    sections: [
      ['Truths of reason and truths of fact', 'For Leibniz, the opposite of a necessary truth involves a contradiction. The opposite of a contingent truth can be conceived without contradiction. Even so, a contingent fact must have a sufficient reason why it obtains rather than another possibility, whether or not we can discover that reason.'],
      ['Monads and harmony', 'Leibniz calls simple substances monads. Each has a changing perspective on the universe. Monads have no direct causal traffic with one another. Pre-established harmony explains why their changes correspond, like clocks whose mechanisms were set to agree.'],
      ['The demand for an explanation', 'Leibniz argues that explaining each contingent state by an earlier state still leaves a question about the whole series. He places the ultimate reason in a necessary being. A critic can challenge whether the series requires a further explanation or whether some facts can simply be brute.']
    ],
    prompt: 'Would an infinite chain of explanations satisfy you? What would still need explaining?',
    reading: ['Monadology, §§7, 31–38, and 78–81', 'Principles of Nature and Grace, §§7–8'], related: ['spinoza', 'kant'],
    quiz: [
      ['What does the principle of sufficient reason require?', ['Every truth is logically necessary', 'Contingent facts have a reason why they obtain', 'Humans already know every explanation'], 1, 'A reason can explain why something happened even when its opposite remains conceivable and the explanation is unknown to us.'],
      ['What does pre-established harmony explain?', ['Why monads causally exchange impressions', 'Why all creatures have identical perspectives', 'Why independent sequences of changes correspond'], 2, 'The harmony coordinates changes across monads without direct causal influence among them.']
    ]
  },
  {
    id: 'kant', name: 'Immanuel Kant', dates: '1724–1804', era: 'Enlightenment', place: 'Königsberg, Prussia',
    title: 'Kant and the Conditions of Experience', theme: 'Knowledge', minutes: 11, year: 1781, date: '1781', event: 'First edition of the Critique of Pure Reason',
    bio: 'Kant’s critical philosophy examines the scope and limits of cognition and argues that moral obligation rests on practical reason.',
    summary: 'Investigate how our own ways of knowing help make objective experience possible.',
    sections: [
      ['A shift in the question', 'Kant asks which conditions a subject must supply for experience of objects to be possible. Space and time are forms of human intuition, and categories such as causality are concepts that help unify what is given into experience of an objective world.'],
      ['Synthetic a priori judgments', 'Kant calls a judgment synthetic when it adds something beyond unpacking a concept. He also argues that some such judgments can be justified independently of particular experiences. In the Second Analogy, an objective sequence of events requires a rule connecting what happens before and after.'],
      ['The boundary of knowledge', 'Kant limits theoretical knowledge to objects as they can appear under our conditions of cognition. He does not treat ordinary objects as mere illusions. His account raises a question about whether it can describe the boundary of experience without making claims about what lies beyond it. Quine later challenges the sharp distinction between truths grounded in meaning and truths grounded in fact.']
    ],
    prompt: 'How would you distinguish an objective change from a change in the order of your perceptions?',
    reading: ['Critique of Pure Reason, B Preface and Second Analogy'], related: ['leibniz', 'plato', 'quine'],
    quiz: [
      ['What does a transcendental inquiry ask in this lesson?', ['What conditions make experience of objects possible?', 'Which physical object was discovered first?', 'What can be known by counting observations alone?'], 0, 'Kant investigates what must be in place for a subject to have objective experience at all.'],
      ['What does Kant mean by a synthetic a priori judgment?', ['A definition justified by a survey', 'An informative judgment justified independently of particular experiences', 'A guess about things beyond possible experience'], 1, 'Synthetic judgments add content, while a priori justification is independent of particular observations.']
    ]
  },
  {
    id: 'wittgenstein', name: 'Ludwig Wittgenstein', dates: '1889–1951', era: 'Contemporary', place: 'Austria and Britain',
    title: 'Wittgenstein and Language Games', theme: 'Language', minutes: 9, year: 1953, date: '1953', event: 'Philosophical Investigations appears posthumously',
    bio: 'Wittgenstein’s early Tractatus examines the logical representation of facts. In his later work he studies the diversity of language through examples of ordinary practices.',
    summary: 'See how language gets its meaning from shared practices and forms of life.',
    sections: [
      ['What a word does', 'In Philosophical Investigations, Wittgenstein asks us to consider commands, jokes, greetings, and reports. Language games pair words with activities. For a large class of cases, understanding a word means knowing how it is used in a practice.'],
      ['Family resemblance', 'Board games, athletics, and solitary puzzles share overlapping features, yet a single feature may fail to cover them all. Wittgenstein uses games to question the assumption that every useful concept must have one essence common to every case.'],
      ['Rules and standards', 'An interpretation of a rule can itself need interpretation. Wittgenstein locates the difference between following a rule and merely thinking one is following it in established practices and standards of correctness. This helps explain the problem with a language whose terms refer to sensations that only one speaker could in principle check.']
    ],
    prompt: 'Choose an ordinary expression and describe two activities in which it does different things.',
    reading: ['Philosophical Investigations, §§23, 43, 65–71, 198–202, and 243–258'], related: ['plato', 'quine'],
    quiz: [
      ['What is a language game?', ['A practice in which words and activities are intertwined', 'Any word with two meanings', 'An ideal language consisting only of propositions'], 0, 'The point of the term is to attend to what people do with words in particular settings.'],
      ['What does family resemblance explain?', ['Why all games must follow the same rule', 'How a concept can cover instances linked by overlapping similarities', 'Why terms are impossible to learn'], 1, 'Overlaps can connect a group even when no one property belongs to every instance.']
    ]
  },
  {
    id: 'quine', name: 'W. V. O. Quine', dates: '1908–2000', era: 'Contemporary', place: 'United States',
    title: 'Quine and the Web of Belief', theme: 'Knowledge', minutes: 9, year: 1951, date: '1951', event: '“Two Dogmas of Empiricism” appears',
    bio: 'An American logician and philosopher, Quine examined how scientific theory relates to observation and challenged assumptions about meaning and translation.',
    summary: 'Explore why a surprising observation rarely tells us exactly which belief to revise.',
    sections: [
      ['Two targets', 'Quine challenges a sharp division between analytic truths and truths grounded in fact. He argues that attempts to explain analyticity appeal to notions such as synonymy that themselves need clarification. His second target is reductionism, the idea that each meaningful statement has an individual basis in immediate experience.'],
      ['Testing a network', 'If a predicted astronomical event fails to appear, we might revise a hypothesis, recalibrate a telescope, or reconsider an auxiliary assumption. The observation bears on the group of claims used to produce the prediction. This is confirmation holism.'],
      ['Revision and resistance', 'On Quine’s picture, some commitments are so central that changing them costs much more than changing local expectations. Holism allows that difference in practice. A critic might still argue that some meaning-based truths have a special status that cannot be explained by differences in how readily we revise them.']
    ],
    prompt: 'When a prediction you trusted failed, what assumptions did you test first?',
    reading: ['“Two Dogmas of Empiricism,” especially §§5–6'], related: ['kant', 'wittgenstein', 'descartes'],
    quiz: [
      ['What does confirmation holism say about a failed prediction?', ['It determines exactly which premise was false', 'It bears on the interconnected assumptions used to derive it', 'It makes observation irrelevant'], 1, 'Predictions depend on theories and auxiliary assumptions. Revision can occur at different points in the network.'],
      ['Why are central beliefs often resistant to revision?', ['Changing them has many consequences elsewhere', 'Experience proves each one individually', 'Quine treats all central beliefs as unrevisable by definition'], 0, 'Patterns of dependence make some revisions more disruptive and costly than others.']
    ]
  },
  {
    id: 'chalmers', name: 'David Chalmers', dates: '1966–present', era: 'Contemporary', place: 'Australia and United States',
    title: 'Chalmers and the Hard Problem', theme: 'Mind', minutes: 10, year: 1995, date: '1995', event: '“Facing Up to the Problem of Consciousness” appears',
    bio: 'Chalmers is an Australian philosopher whose work on consciousness, metaphysics, and philosophy of mind includes The Conscious Mind.',
    summary: 'Ask why the processing of information should feel like anything from the inside.',
    sections: [
      ['Functions and experience', 'A functional explanation might show how a system discriminates colors, integrates information, and reports what it sees. Chalmers calls problems of this kind “easy” in the technical sense that familiar explanatory methods apply. The hard problem asks why these processes are accompanied by a felt quality at all.'],
      ['The zombie argument', 'A philosophical zombie would be a complete physical duplicate of a conscious person with no experience. Chalmers argues from an idealized form of conceivability to a claim about possibility, which would conflict with reductive physicalism. The thought experiment is a tool for probing what the physical facts entail.'],
      ['Where physicalists reply', 'A physicalist may allow that we can describe a zombie without seeing a contradiction while denying that this shows genuine possibility. A distinct way of thinking about experience may hide an identity that holds necessarily. The dispute echoes a pressure point in Descartes about the move from conceivability to possibility.']
    ],
    prompt: 'What would have to be added to a complete explanation of color discrimination to explain a red experience?',
    reading: ['“Facing Up to the Problem of Consciousness”', 'The Conscious Mind, chapter 3'], related: ['descartes', 'wittgenstein'],
    quiz: [
      ['Which is an example of the hard problem?', ['How do visual inputs guide a report?', 'How does attention select a stimulus?', 'Why is processing accompanied by experience?'], 2, 'A mechanism can explain functional performance. The hard problem concerns the existence of felt experience.'],
      ['Which inference do physicalist critics of the zombie argument often challenge?', ['From idealized conceivability to metaphysical possibility', 'From experience to someone’s ability to make a report', 'From successful discrimination to a difference in stimuli'], 0, 'A description can appear coherent to us even if an identity or entailment we fail to recognize makes it impossible.']
    ]
  },
{
  "id": "rawls",
  "name": "John Rawls",
  "dates": "1921–2002",
  "era": "Contemporary",
  "place": "United States",
  "title": "Justice and the Veil of Ignorance",
  "theme": "Politics",
  "minutes": 8,
  "year": 1971,
  "date": "1971",
  "event": "A Theory of Justice",
  "bio": "Rawls asks how citizens could choose fair principles without knowing their social position.",
  "summary": "Reconstructed lesson. Rawls asks how citizens could choose fair principles without knowing their social position.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Original position",
      "The veil excludes knowledge of class, talents, religion and personal ambitions, but not general facts about society. The parties choose principles for the basic structure, rather than bargaining from existing privilege."
    ],
    [
      "Two principles",
      "Equal basic liberties have priority. Fair equality of opportunity precedes the difference principle, under which inequalities must benefit the least advantaged. This is not a demand for equal outcomes."
    ],
    [
      "Objections",
      "Nozick argues that just acquisition and voluntary transfer matter more than a desired distribution. Critics also question whether parties behind the veil would choose Rawls’s principles rather than a utilitarian rule."
    ]
  ],
  "prompt": "Would you accept the rules of your society without knowing your place in it?",
  "reading": [
    "A Theory of Justice, §§11–17, 24–26"
  ],
  "related": [
    "nozick",
    "hobbes"
  ],
  "quiz": [
    [
      "What does the difference principle require?",
      [
        "Inequalities benefit the least advantaged",
        "Everyone earns exactly the same",
        "The richest decide the rules"
      ],
      0,
      "Correct: Inequalities benefit the least advantaged. The veil excludes knowledge of class, talents, religion and personal ambitions, but not general facts about society. The parties choose principles for the basic structure, rather than bargaining from existing privilege."
    ]
  ]
},
{
  "id": "hobbes",
  "name": "Thomas Hobbes",
  "dates": "1588–1679",
  "era": "Early Modern",
  "place": "England",
  "title": "The Social Contract and Political Authority",
  "theme": "Politics",
  "minutes": 8,
  "year": 1651,
  "date": "1651",
  "event": "Leviathan",
  "bio": "Hobbes explains why rational individuals might authorize a powerful common government.",
  "summary": "Reconstructed lesson. Hobbes explains why rational individuals might authorize a powerful common government.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "The state of nature",
      "Without a common power, insecurity, competition and distrust make cooperation fragile. Even peaceful people have reason to fear others; this is a structural problem rather than a claim that everyone is malicious."
    ],
    [
      "Covenant and sovereign",
      "People authorize a sovereign to enforce covenants and secure peace. A promise without enforcement may be unreliable. The right to resist immediate threats to one’s own life nevertheless remains."
    ],
    [
      "Objections",
      "Locke gives government more limited authority and a stronger role for rights. Rawls asks about fairness of institutions rather than merely the conditions for peace."
    ]
  ],
  "prompt": "How much liberty would you surrender for reliable security?",
  "reading": [
    "Leviathan, chapters XIII–XVIII, XXI"
  ],
  "related": [
    "locke",
    "rawls"
  ],
  "quiz": [
    [
      "Why is a common power needed?",
      [
        "To make cooperation and covenants secure",
        "To abolish all disagreement",
        "Because humans cannot reason"
      ],
      0,
      "Correct: To make cooperation and covenants secure. Without a common power, insecurity, competition and distrust make cooperation fragile. Even peaceful people have reason to fear others; this is a structural problem rather than a claim that everyone is malicious."
    ]
  ]
},
{
  "id": "mill",
  "name": "John Stuart Mill",
  "dates": "1806–1873",
  "era": "19th Century",
  "place": "Britain",
  "title": "Utilitarianism and the Good of Happiness",
  "theme": "Ethics",
  "minutes": 8,
  "year": 1861,
  "date": "1861",
  "event": "Utilitarianism",
  "bio": "Mill evaluates conduct through its consequences for happiness while distinguishing qualities of pleasure.",
  "summary": "Reconstructed lesson. Mill evaluates conduct through its consequences for happiness while distinguishing qualities of pleasure.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "The principle",
      "Actions are right insofar as they tend to promote happiness, understood as pleasure and absence of pain. Everyone’s welfare matters impartially."
    ],
    [
      "Quality of pleasure",
      "Mill distinguishes higher and lower pleasures, appealing to the judgment of people acquainted with both. Intellectual and moral activities can have value beyond sheer quantity of sensation."
    ],
    [
      "Objections",
      "A simple aggregate calculation may appear to permit sacrificing individuals. Mill defends justice and rights through their importance to security and general welfare, while Rawls questions aggregating gains across persons."
    ]
  ],
  "prompt": "Would a more pleasurable life necessarily be a better life?",
  "reading": [
    "Utilitarianism, chapters II and V"
  ],
  "related": [
    "epicurus",
    "rawls",
    "nozick"
  ],
  "quiz": [
    [
      "What distinguishes Mill’s account of pleasure?",
      [
        "Quality as well as quantity matters",
        "Only bodily pleasures matter",
        "Pleasure is irrelevant"
      ],
      0,
      "Correct: Quality as well as quantity matters. Actions are right insofar as they tend to promote happiness, understood as pleasure and absence of pain. Everyone’s welfare matters impartially."
    ]
  ]
},
{
  "id": "hume",
  "name": "David Hume",
  "dates": "1711–1776",
  "era": "Enlightenment",
  "place": "Scotland",
  "title": "Empiricism and the Problem of Induction",
  "theme": "Knowledge",
  "minutes": 8,
  "year": 1748,
  "date": "1748",
  "event": "An Enquiry Concerning Human Understanding",
  "bio": "Hume investigates why past observations cannot deductively guarantee future events.",
  "summary": "Reconstructed lesson. Hume investigates why past observations cannot deductively guarantee future events.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Impressions and ideas",
      "Hume distinguishes lively impressions from less vivid ideas and investigates how ideas depend on experience. Our expectation that fire will burn draws on observed regularities."
    ],
    [
      "Induction",
      "The opposite of a prediction about the future is not contradictory. Justifying induction by past success already assumes that past regularities guide the future, which risks circularity."
    ],
    [
      "Custom and response",
      "Habit explains why we form causal expectations even without a deductive proof. Popper emphasizes testing conjectures; Kant asks what conditions make objective causal experience possible."
    ]
  ],
  "prompt": "What justifies expecting tomorrow to resemble today?",
  "reading": [
    "Enquiry Concerning Human Understanding, sections IV–V, VII"
  ],
  "related": [
    "kant",
    "popper",
    "quine"
  ],
  "quiz": [
    [
      "Why is an inductive justification of induction problematic?",
      [
        "It assumes the reliability it seeks to establish",
        "Past events never occur",
        "Deduction is impossible"
      ],
      0,
      "Correct: It assumes the reliability it seeks to establish. Hume distinguishes lively impressions from less vivid ideas and investigates how ideas depend on experience. Our expectation that fire will burn draws on observed regularities."
    ]
  ]
},
{
  "id": "kierkegaard",
  "name": "Søren Kierkegaard",
  "dates": "1813–1855",
  "era": "19th Century",
  "place": "Denmark",
  "title": "Existence, Faith and the Self",
  "theme": "Existence",
  "minutes": 8,
  "year": 1843,
  "date": "1843",
  "event": "Either/Or and Fear and Trembling",
  "bio": "Kierkegaard explores how individuals become themselves through commitments and choices.",
  "summary": "Reconstructed lesson. Kierkegaard explores how individuals become themselves through commitments and choices.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Ways of living",
      "His pseudonymous works contrast aesthetic immediacy, ethical commitment and religious existence. These are perspectives on life, not a mechanical sequence everyone must follow."
    ],
    [
      "Anxiety and faith",
      "Freedom exposes us to possibilities and responsibility. Faith involves a personally appropriated commitment that cannot be reduced to objective demonstration. Abraham’s story exposes the tension between ethical universality and religious devotion."
    ],
    [
      "Comparison",
      "Sartre likewise emphasizes choice but rejects a divine foundation for human existence. A critic can ask how inward conviction is distinguished from self-deception or fanaticism."
    ]
  ],
  "prompt": "Can a commitment be rational without being demonstrably certain?",
  "reading": [
    "Either/Or; Fear and Trembling; The Concept of Anxiety"
  ],
  "related": [
    "sartre"
  ],
  "quiz": [
    [
      "What does anxiety reveal in Kierkegaard’s analysis?",
      [
        "The possibilities opened by freedom",
        "The impossibility of choosing",
        "A proof that faith is false"
      ],
      0,
      "Correct: The possibilities opened by freedom. His pseudonymous works contrast aesthetic immediacy, ethical commitment and religious existence. These are perspectives on life, not a mechanical sequence everyone must follow."
    ]
  ]
},
{
  "id": "nozick",
  "name": "Robert Nozick",
  "dates": "1938–2002",
  "era": "Contemporary",
  "place": "United States",
  "title": "Libertarianism, Rights and the Experience Machine",
  "theme": "Ethics",
  "minutes": 8,
  "year": 1974,
  "date": "1974",
  "event": "Anarchy, State, and Utopia",
  "bio": "Nozick challenges patterned distribution and the idea that experience is all that matters.",
  "summary": "Reconstructed lesson. Nozick challenges patterned distribution and the idea that experience is all that matters.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Experience machine",
      "Imagine a machine providing any desired experience while your body remains connected to it. Reluctance to enter suggests we value actually doing things, being a certain person and contact with reality."
    ],
    [
      "Entitlement theory",
      "Justice in holdings depends on legitimate acquisition, voluntary transfer and rectification of injustice. Nozick argues that continually enforcing a distributional pattern can interfere with voluntary exchanges."
    ],
    [
      "Objections",
      "Rawls emphasizes fair background institutions and the arbitrary distribution of talents. The experience-machine intuition may also reflect status quo bias, rather than decisively refute hedonism."
    ]
  ],
  "prompt": "Would you enter a machine that guaranteed an apparently wonderful life?",
  "reading": [
    "Anarchy, State, and Utopia, pp. 42–45 and chapter 7"
  ],
  "related": [
    "rawls",
    "epicurus",
    "mill"
  ],
  "quiz": [
    [
      "What does the experience machine test?",
      [
        "Whether experience alone makes life valuable",
        "Whether computers can calculate",
        "Whether all pleasures are equally intense"
      ],
      0,
      "Correct: Whether experience alone makes life valuable. Imagine a machine providing any desired experience while your body remains connected to it. Reluctance to enter suggests we value actually doing things, being a certain person and contact with reality."
    ]
  ]
},
{
  "id": "berkeley",
  "name": "George Berkeley",
  "dates": "1685–1753",
  "era": "Early Modern",
  "place": "Ireland",
  "title": "Idealism and Perception",
  "theme": "Reality",
  "minutes": 8,
  "year": 1710,
  "date": "1710",
  "event": "A Treatise Concerning the Principles of Human Knowledge",
  "bio": "Berkeley challenges the idea of mind-independent material substance.",
  "summary": "Reconstructed lesson. Berkeley challenges the idea of mind-independent material substance.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Ideas and spirits",
      "Ordinary sensible objects are collections of perceived ideas. Berkeley rejects a material substratum existing independently of all perception, while retaining active perceiving spirits."
    ],
    [
      "Continuity",
      "Objects do not disappear whenever a particular human stops looking. Berkeley appeals to God and the stable order of ideas to explain the continuity and regularity of experience."
    ],
    [
      "Objections",
      "The view avoids a gap between perceived qualities and unknowable matter, but its theological explanation and account of shared objects invite challenges. Locke distinguishes qualities and posits a material substratum."
    ]
  ],
  "prompt": "What would it mean for a sensible object to exist entirely unperceived?",
  "reading": [
    "Principles of Human Knowledge, §§1–33; Three Dialogues"
  ],
  "related": [
    "locke",
    "hume",
    "descartes"
  ],
  "quiz": [
    [
      "What does Berkeley reject?",
      [
        "Mind-independent material substance",
        "All ordinary objects",
        "The existence of perceiving minds"
      ],
      0,
      "Correct: Mind-independent material substance. Ordinary sensible objects are collections of perceived ideas. Berkeley rejects a material substratum existing independently of all perception, while retaining active perceiving spirits."
    ]
  ]
},
{
  "id": "aquinas",
  "name": "Thomas Aquinas",
  "dates": "1225–1274",
  "era": "Medieval",
  "place": "Italy and France",
  "title": "Classical Theism and the Five Ways",
  "theme": "Reality",
  "minutes": 8,
  "year": 1265,
  "date": "1265",
  "event": "Summa Theologiae",
  "bio": "Aquinas develops arguments from features of the world toward a first explanatory principle.",
  "summary": "Reconstructed lesson. Aquinas develops arguments from features of the world toward a first explanatory principle.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Change and causation",
      "The First Way starts from change, understood as the actualization of potential. Something already actual accounts for the actualization. The Second Way considers efficient causes; neither is simply an argument about a first moment in time."
    ],
    [
      "Other ways",
      "The Third Way considers contingency and necessity, the Fourth gradations of perfection, and the Fifth the directed behavior of natural things. Their conclusions require further argument to establish the attributes of classical theism."
    ],
    [
      "Objections",
      "Critics challenge the rejection of an infinite essentially ordered series and the move to God. Hume questions causal and design inferences; Leibniz develops a distinct sufficient-reason argument."
    ]
  ],
  "prompt": "Does explaining a chain of causes require a different kind of cause?",
  "reading": [
    "Summa Theologiae, I, question 2, article 3"
  ],
  "related": [
    "aristotle",
    "leibniz",
    "hume"
  ],
  "quiz": [
    [
      "What is the First Way primarily about?",
      [
        "Change and actualization of potential",
        "The age of the universe",
        "A definition of perfect happiness"
      ],
      0,
      "Correct: Change and actualization of potential. The First Way starts from change, understood as the actualization of potential. Something already actual accounts for the actualization. The Second Way considers efficient causes; neither is simply an argument about a first moment in time."
    ]
  ]
},
{
  "id": "epictetus",
  "name": "Epictetus",
  "dates": "c. 50–135 CE",
  "era": "Ancient",
  "place": "Roman Empire",
  "title": "Stoicism and the Discipline of Judgment",
  "theme": "Ethics",
  "minutes": 8,
  "year": 108,
  "date": "108",
  "event": "Discourses and Enchiridion",
  "bio": "Epictetus locates freedom in our use of judgments and choices.",
  "summary": "Reconstructed lesson. Epictetus locates freedom in our use of judgments and choices.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "What is up to us",
      "Our judgments, impulses and choices are in our power in a sense that reputation, wealth and bodily circumstances are not. The distinction guides where to direct effort."
    ],
    [
      "Impressions",
      "An upsetting impression need not immediately receive assent. Examine the judgment it contains and act in accordance with reason and virtue. Stoicism does not demand passivity about injustice."
    ],
    [
      "Objections",
      "External conditions still matter practically, even if virtue alone constitutes the good in Stoic ethics. Aristotle gives external goods a larger role in flourishing."
    ]
  ],
  "prompt": "Which part of a frustrating situation is actually yours to decide?",
  "reading": [
    "Enchiridion, §§1, 5; Discourses, I.1"
  ],
  "related": [
    "aristotle",
    "epicurus",
    "spinoza"
  ],
  "quiz": [
    [
      "What is central to Stoic freedom?",
      [
        "The responsible use of judgments and choices",
        "Control of every external event",
        "Suppressing every feeling"
      ],
      0,
      "Correct: The responsible use of judgments and choices. Our judgments, impulses and choices are in our power in a sense that reputation, wealth and bodily circumstances are not. The distinction guides where to direct effort."
    ]
  ]
},
{
  "id": "popper",
  "name": "Karl Popper",
  "dates": "1902–1994",
  "era": "Contemporary",
  "place": "Austria and Britain",
  "title": "Critical Rationalism and Falsification",
  "theme": "Knowledge",
  "minutes": 8,
  "year": 1934,
  "date": "1934",
  "event": "The Logic of Scientific Discovery",
  "bio": "Popper proposes risky empirical tests rather than verification as a criterion of scientific inquiry.",
  "summary": "Reconstructed lesson. Popper proposes risky empirical tests rather than verification as a criterion of scientific inquiry.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Falsifiability",
      "A scientific theory excludes some possible observations. Universal claims cannot be conclusively verified by finitely many examples, but an accepted counterinstance can conflict with a universal claim."
    ],
    [
      "Conjectures and criticism",
      "Scientists propose explanations and subject them to severe tests. Surviving tests corroborates a theory without proving it true. Falsifiability is a demarcation proposal, not a general definition of meaningfulness."
    ],
    [
      "Holism",
      "Quine and Duhem highlight auxiliary assumptions: a failed prediction tests a network. Popper acknowledges methodological decisions about basic statements, so falsification in practice is not mechanically conclusive."
    ]
  ],
  "prompt": "What observation would make you reconsider a belief?",
  "reading": [
    "The Logic of Scientific Discovery, chapters 1 and 4; Conjectures and Refutations"
  ],
  "related": [
    "quine",
    "hume",
    "kuhn"
  ],
  "quiz": [
    [
      "What makes a theory falsifiable?",
      [
        "It rules out possible observations",
        "It has already been disproved",
        "It is supported by many followers"
      ],
      0,
      "Correct: It rules out possible observations. A scientific theory excludes some possible observations. Universal claims cannot be conclusively verified by finitely many examples, but an accepted counterinstance can conflict with a universal claim."
    ]
  ]
},
{
  "id": "sartre",
  "name": "Jean-Paul Sartre",
  "dates": "1905–1980",
  "era": "Contemporary",
  "place": "France",
  "title": "Existentialism, Freedom and Bad Faith",
  "theme": "Existence",
  "minutes": 8,
  "year": 1943,
  "date": "1943",
  "event": "Being and Nothingness",
  "bio": "Sartre argues that humans are not defined by a fixed preexisting essence.",
  "summary": "Reconstructed lesson. Sartre argues that humans are not defined by a fixed preexisting essence.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Existence and projects",
      "For Sartre, humans exist before defining themselves through projects and actions. Freedom operates within facticity: our circumstances and past constrain possibilities without entirely defining what we make of them."
    ],
    [
      "Bad faith",
      "A person may treat a social role as a fixed identity or pretend to have no constraints at all. Bad faith evades the tension between facticity and transcendence."
    ],
    [
      "Objections",
      "Social structures, coercion and psychological limitations complicate accounts of responsibility. Kierkegaard also emphasizes commitment but places it in a religious framework."
    ]
  ],
  "prompt": "When does describing yourself become an excuse not to choose?",
  "reading": [
    "Being and Nothingness, Part I, chapter 2; Existentialism Is a Humanism"
  ],
  "related": [
    "kierkegaard",
    "epictetus"
  ],
  "quiz": [
    [
      "What is bad faith?",
      [
        "Evading the tension between freedom and facticity",
        "Recognizing real constraints",
        "Any religious commitment"
      ],
      0,
      "Correct: Evading the tension between freedom and facticity. For Sartre, humans exist before defining themselves through projects and actions. Freedom operates within facticity: our circumstances and past constrain possibilities without entirely defining what we make of them."
    ]
  ]
},
{
  "id": "locke",
  "name": "John Locke",
  "dates": "1632–1704",
  "era": "Early Modern",
  "place": "England",
  "title": "Personal Identity and Consciousness",
  "theme": "Mind",
  "minutes": 8,
  "year": 1694,
  "date": "1694",
  "event": "Essay chapter on identity and diversity",
  "bio": "Locke separates personal identity from merely sharing the same body or substance.",
  "summary": "Reconstructed lesson. Locke separates personal identity from merely sharing the same body or substance.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Person and organism",
      "Locke distinguishes a human animal from a person, a thinking intelligent being able to consider itself as itself across times and places."
    ],
    [
      "Consciousness",
      "Personal identity extends as far as consciousness can reach back to past actions. The prince and cobbler example separates the continuity of consciousness from bodily continuity."
    ],
    [
      "Objections",
      "Reid’s brave officer objection challenges transitivity if direct memory is the criterion. Butler argues that remembering an experience already presupposes identity. Psychological continuity theories refine the proposal."
    ]
  ],
  "prompt": "Would you remain the same person if your memories were transferred?",
  "reading": [
    "An Essay Concerning Human Understanding, II.xxvii"
  ],
  "related": [
    "descartes",
    "ship-of-theseus"
  ],
  "quiz": [
    [
      "What is central to Locke’s account of personal identity?",
      [
        "Continuity of consciousness",
        "Identical atoms",
        "Unchanged social status"
      ],
      0,
      "Correct: Continuity of consciousness. Locke distinguishes a human animal from a person, a thinking intelligent being able to consider itself as itself across times and places."
    ]
  ]
},
{
  "id": "avicenna",
  "name": "Avicenna",
  "dates": "980–1037",
  "era": "Medieval",
  "place": "Persia and Central Asia",
  "title": "Existence, Essence and the Floating Man",
  "theme": "Reality",
  "minutes": 8,
  "year": 1020,
  "date": "1020",
  "event": "The Book of Healing",
  "bio": "Avicenna distinguishes what a thing is from whether it exists and investigates self-awareness.",
  "summary": "Reconstructed lesson. Avicenna distinguishes what a thing is from whether it exists and investigates self-awareness.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Essence and existence",
      "Understanding what a horse is does not establish that any horse exists. Possible beings require causes for their existence; the Necessary Existent does not depend on another."
    ],
    [
      "Floating man",
      "Imagine a newly created person suspended without sensory contact. Avicenna argues that such a person would affirm their own existence despite not affirming the body through sensation."
    ],
    [
      "Objections",
      "Self-awareness without bodily awareness may show an epistemic distinction without establishing that a soul can exist apart from the body. Compare Descartes and Aquinas."
    ]
  ],
  "prompt": "Does awareness of yourself require awareness of your body?",
  "reading": [
    "The Healing, On the Soul I.1; Metaphysics VIII"
  ],
  "related": [
    "aquinas",
    "descartes",
    "leibniz"
  ],
  "quiz": [
    [
      "What does the Floating Man explore?",
      [
        "Self-awareness without sensory awareness of the body",
        "The mechanics of flight",
        "The impossibility of consciousness"
      ],
      0,
      "Correct: Self-awareness without sensory awareness of the body. Understanding what a horse is does not establish that any horse exists. Possible beings require causes for their existence; the Necessary Existent does not depend on another."
    ]
  ]
},
{
  "id": "kuhn",
  "name": "Thomas Kuhn",
  "dates": "1922–1996",
  "era": "Contemporary",
  "place": "United States",
  "title": "Scientific Paradigms and Revolutions",
  "theme": "Knowledge",
  "minutes": 8,
  "year": 1962,
  "date": "1962",
  "event": "The Structure of Scientific Revolutions",
  "bio": "Kuhn examines how scientific communities change their shared frameworks.",
  "summary": "Reconstructed lesson. Kuhn examines how scientific communities change their shared frameworks.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Normal science",
      "A paradigm supplies exemplary solutions, concepts, instruments and standards for puzzle-solving. Scientists usually work within such a framework rather than constantly questioning its foundations."
    ],
    [
      "Revolution",
      "Persistent anomalies can produce crisis and a competing framework may reorganize the field. Incommensurability concerns differences in concepts and standards, not the impossibility of every comparison."
    ],
    [
      "Comparison",
      "Popper stresses criticism and severe tests, whereas Kuhn describes the historical productivity of sustained normal science. Critics ask how rational choice between paradigms is possible without a neutral algorithm."
    ]
  ],
  "prompt": "When should researchers abandon a framework rather than repair it?",
  "reading": [
    "The Structure of Scientific Revolutions, chapters II–XIII"
  ],
  "related": [
    "popper",
    "quine"
  ],
  "quiz": [
    [
      "What characterizes normal science?",
      [
        "Puzzle-solving within a shared framework",
        "Rejecting every accepted theory daily",
        "Ignoring all empirical evidence"
      ],
      0,
      "Correct: Puzzle-solving within a shared framework. A paradigm supplies exemplary solutions, concepts, instruments and standards for puzzle-solving. Scientists usually work within such a framework rather than constantly questioning its foundations."
    ]
  ]
},
{
  "id": "arendt",
  "name": "Hannah Arendt",
  "dates": "1906–1975",
  "era": "Contemporary",
  "place": "Germany and United States",
  "title": "The Banality of Evil",
  "theme": "Politics",
  "minutes": 8,
  "year": 1963,
  "date": "1963",
  "event": "Eichmann in Jerusalem",
  "bio": "Arendt examines the relationship between thoughtlessness, judgment and responsibility.",
  "summary": "Reconstructed lesson. Arendt examines the relationship between thoughtlessness, judgment and responsibility.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Banality",
      "Arendt’s controversial account concerns the apparent thoughtlessness and bureaucratic clichés of an individual involved in horrific crimes. Banality does not mean the crimes were minor or that the perpetrator lacked responsibility."
    ],
    [
      "Judgment",
      "Institutional roles and routine obedience can obscure moral responsibility. The capacity to think and judge for oneself matters when established norms become corrupt."
    ],
    [
      "Objections",
      "Historical critics dispute aspects of Arendt’s portrait, including the extent of ideological commitment. Her broader question about responsibility under bureaucratic systems survives that dispute."
    ]
  ],
  "prompt": "When is obedience itself a moral failure?",
  "reading": [
    "Eichmann in Jerusalem; Responsibility and Judgment"
  ],
  "related": [
    "kant",
    "sartre"
  ],
  "quiz": [
    [
      "What does banality mean in Arendt’s argument?",
      [
        "A disturbing ordinariness or thoughtlessness in the perpetrator",
        "The harms were trivial",
        "Obedience eliminates responsibility"
      ],
      0,
      "Correct: A disturbing ordinariness or thoughtlessness in the perpetrator. Arendt’s controversial account concerns the apparent thoughtlessness and bureaucratic clichés of an individual involved in horrific crimes. Banality does not mean the crimes were minor or that the perpetrator lacked responsibility."
    ]
  ]
},
{
  "id": "ockham",
  "name": "William of Ockham",
  "dates": "c. 1287–1347",
  "era": "Medieval",
  "place": "England and continental Europe",
  "title": "Nominalism and the Problem of Universals",
  "theme": "Reality",
  "minutes": 8,
  "year": 1323,
  "date": "1323",
  "event": "Summa Logicae",
  "bio": "Ockham asks whether shared concepts require independently existing universals.",
  "summary": "Reconstructed lesson. Ockham asks whether shared concepts require independently existing universals.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Universals",
      "Many individuals are called human. Realists explain this through some shared universal; Ockham holds that only individuals exist outside the mind and universal concepts can signify many individuals."
    ],
    [
      "Parsimony",
      "Do not posit unnecessary entities when an explanation works without them. This is a methodological preference, not proof that the simplest theory must always be true."
    ],
    [
      "Comparison",
      "Plato’s Forms provide a contrasting realist account. Wittgenstein’s family resemblance raises a different question about how concepts cover cases without a single shared definition."
    ]
  ],
  "prompt": "Does a shared word require a shared entity?",
  "reading": [
    "Summa Logicae, Part I, chapters 14–17"
  ],
  "related": [
    "plato",
    "wittgenstein"
  ],
  "quiz": [
    [
      "What does Ockham deny?",
      [
        "Extra-mental universals as additional entities",
        "The existence of individual humans",
        "The usefulness of general terms"
      ],
      0,
      "Correct: Extra-mental universals as additional entities. Many individuals are called human. Realists explain this through some shared universal; Ockham holds that only individuals exist outside the mind and universal concepts can signify many individuals."
    ]
  ]
},
{
  "id": "gettier",
  "name": "Edmund Gettier",
  "dates": "1927–2021",
  "era": "Contemporary",
  "place": "United States",
  "title": "The Gettier Problem",
  "theme": "Knowledge",
  "minutes": 8,
  "year": 1963,
  "date": "1963",
  "event": "Is Justified True Belief Knowledge?",
  "bio": "Gettier challenges a traditional analysis of knowledge.",
  "summary": "Reconstructed lesson. Gettier challenges a traditional analysis of knowledge.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Three conditions",
      "A familiar analysis says a person knows a proposition if it is true, believed and justified. Each condition seems necessary, but their conjunction may not be sufficient."
    ],
    [
      "Epistemic luck",
      "A person can infer a true conclusion from a justified but false premise. The truth of the conclusion is accidental relative to the evidence, making it an intuitive case of justified true belief without knowledge."
    ],
    [
      "Responses",
      "No-false-lemmas conditions, causal theories, safety and reliability attempt to exclude luck. Each faces difficult cases, so the analysis remains contested."
    ]
  ],
  "prompt": "Can you have excellent evidence and reach the truth for the wrong reason?",
  "reading": [
    "Is Justified True Belief Knowledge? (1963)"
  ],
  "related": [
    "plato",
    "quine"
  ],
  "quiz": [
    [
      "What do Gettier cases challenge?",
      [
        "The sufficiency of justified true belief for knowledge",
        "The need for truth",
        "The existence of beliefs"
      ],
      0,
      "Correct: The sufficiency of justified true belief for knowledge. A familiar analysis says a person knows a proposition if it is true, believed and justified. Each condition seems necessary, but their conjunction may not be sufficient."
    ]
  ]
},
{
  "id": "montaigne",
  "name": "Michel de Montaigne",
  "dates": "1533–1592",
  "era": "Early Modern",
  "place": "France",
  "title": "Skepticism and the Examined Life",
  "theme": "Knowledge",
  "minutes": 8,
  "year": 1580,
  "date": "1580",
  "event": "Essays",
  "bio": "Montaigne uses self-examination and skepticism to question human confidence.",
  "summary": "Reconstructed lesson. Montaigne uses self-examination and skepticism to question human confidence.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Fallibility",
      "The Essays compare conflicting customs and judgments, revealing how habits shape what seems natural or certain. Montaigne asks what he knows rather than constructing a rigid system."
    ],
    [
      "Skeptical practice",
      "Drawing on Pyrrhonian skepticism, he exposes opposing arguments and the limits of reason. His approach encourages intellectual humility without requiring withdrawal from ordinary life."
    ],
    [
      "Comparison",
      "Descartes uses doubt to seek certainty, while Montaigne often dwells on uncertainty. A critic asks whether skepticism can consistently guide action."
    ]
  ],
  "prompt": "Which of your convictions might be inherited from custom?",
  "reading": [
    "Essays, II.12, Apology for Raymond Sebond"
  ],
  "related": [
    "descartes",
    "hume"
  ],
  "quiz": [
    [
      "What distinguishes Montaigne’s skeptical practice?",
      [
        "Examining fallibility and conflicting judgments",
        "Proving all beliefs false",
        "Rejecting self-examination"
      ],
      0,
      "Correct: Examining fallibility and conflicting judgments. The Essays compare conflicting customs and judgments, revealing how habits shape what seems natural or certain. Montaigne asks what he knows rather than constructing a rigid system."
    ]
  ]
},
{
  "id": "anscombe",
  "name": "G. E. M. Anscombe",
  "dates": "1919–2001",
  "era": "Contemporary",
  "place": "Britain",
  "title": "Intention and Moral Philosophy",
  "theme": "Ethics",
  "minutes": 8,
  "year": 1957,
  "date": "1957",
  "event": "Intention",
  "bio": "Anscombe investigates what makes an action intentional and challenges modern moral vocabulary.",
  "summary": "Reconstructed lesson. Anscombe investigates what makes an action intentional and challenges modern moral vocabulary.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Action under a description",
      "One bodily movement can be described as pumping water, supplying a house or poisoning inhabitants. Whether it is intentional depends on the description and the agent’s practical knowledge."
    ],
    [
      "The why question",
      "Intentional action is illuminated by a distinctive application of the question why. Reasons can explain action without being mere predictions of bodily movement."
    ],
    [
      "Ethical criticism",
      "In Modern Moral Philosophy, Anscombe challenges obligation language detached from its historical law-like framework and calls for renewed attention to virtues and philosophy of psychology. This is not simply a rejection of every consequence."
    ]
  ],
  "prompt": "Can the same movement be intentional in one respect but accidental in another?",
  "reading": [
    "Intention, §§5–8, 23–26; Modern Moral Philosophy (1958)"
  ],
  "related": [
    "aristotle",
    "wittgenstein",
    "mill"
  ],
  "quiz": [
    [
      "Why does the description of an action matter?",
      [
        "An action can be intentional under one description but not another",
        "Every action has only one description",
        "Descriptions determine all consequences"
      ],
      0,
      "Correct: An action can be intentional under one description but not another. One bodily movement can be described as pumping water, supplying a house or poisoning inhabitants. Whether it is intentional depends on the description and the agent’s practical knowledge."
    ]
  ]
},
{
  "id": "moral-luck",
  "name": "Thomas Nagel and Bernard Williams",
  "dates": "1937–present; 1929–2003",
  "era": "Contemporary",
  "place": "United States and Britain",
  "title": "Moral Luck",
  "theme": "Ethics",
  "minutes": 8,
  "year": 1976,
  "date": "1976",
  "event": "Moral Luck symposium",
  "bio": "Moral luck challenges the idea that responsibility depends only on what we control.",
  "summary": "Reconstructed lesson. Moral luck challenges the idea that responsibility depends only on what we control.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Control principle",
      "We often think people should be judged only for what is under their control. Yet two equally negligent drivers may be judged differently if only one causes injury."
    ],
    [
      "Kinds of luck",
      "Nagel distinguishes resultant luck, circumstantial luck, constitutive luck and causal luck. These affect outcomes, situations, character and the antecedent causes of action."
    ],
    [
      "Responses",
      "One can distinguish blameworthiness from liability or harm, or accept that moral assessment involves luck. Williams explores how outcomes can affect retrospective justification and agent-regret."
    ]
  ],
  "prompt": "Should equally reckless actions receive equal blame despite different outcomes?",
  "reading": [
    "Nagel, Moral Luck; Williams, Moral Luck"
  ],
  "related": [
    "epictetus",
    "kant",
    "anscombe"
  ],
  "quiz": [
    [
      "Which kind of luck concerns how an action turns out?",
      [
        "Resultant luck",
        "Constitutive luck",
        "Circumstantial luck"
      ],
      0,
      "Correct: Resultant luck. We often think people should be judged only for what is under their control. Yet two equally negligent drivers may be judged differently if only one causes injury."
    ]
  ]
},
{
  "id": "ship-of-theseus",
  "name": "The Ship of Theseus",
  "dates": "Ancient thought experiment",
  "era": "Ancient",
  "place": "Greece",
  "title": "Identity Over Time",
  "theme": "Reality",
  "minutes": 8,
  "year": -100,
  "date": "c. 100 BCE",
  "event": "The Ship of Theseus paradox",
  "bio": "The paradox asks whether an object remains identical through gradual replacement.",
  "summary": "Reconstructed lesson. The paradox asks whether an object remains identical through gradual replacement.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Replacement",
      "If each plank of a ship is gradually replaced, ordinary practice may regard the resulting ship as the same. But none of its original material remains."
    ],
    [
      "Reassembly",
      "Hobbes considers the complication of rebuilding a ship from the discarded planks. Both ships have a plausible claim to identity, yet numerical identity cannot branch into two distinct objects."
    ],
    [
      "Responses",
      "Material continuity, functional continuity, spatiotemporal continuity and four-dimensional accounts offer different answers. The paradox also illuminates personal identity, without assuming people are merely artifacts."
    ]
  ],
  "prompt": "Which ship would you call the original, and why?",
  "reading": [
    "Plutarch, Life of Theseus, 23; Hobbes, De Corpore, II.11"
  ],
  "related": [
    "locke",
    "hobbes"
  ],
  "quiz": [
    [
      "What makes the reassembly case especially difficult?",
      [
        "Two different objects appear to claim the same identity",
        "No parts were replaced",
        "Both ships must be imaginary"
      ],
      0,
      "Correct: Two different objects appear to claim the same identity. If each plank of a ship is gradually replaced, ordinary practice may regard the resulting ship as the same. But none of its original material remains."
    ]
  ]
},
{
  "id": "boethius",
  "name": "Boethius",
  "dates": "c. 480–524",
  "era": "Medieval",
  "place": "Italy",
  "title": "Divine Foreknowledge and Free Will",
  "theme": "Reality",
  "minutes": 8,
  "year": 524,
  "date": "524",
  "event": "The Consolation of Philosophy",
  "bio": "Boethius considers whether infallible divine knowledge makes human choices necessary.",
  "summary": "Reconstructed lesson. Boethius considers whether infallible divine knowledge makes human choices necessary.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "The puzzle",
      "If God knows that an action will occur, it cannot turn out otherwise while that knowledge is true. Does this make the action necessary or unfree?"
    ],
    [
      "Eternity",
      "Boethius distinguishes divine eternity from an indefinitely long temporal life. God apprehends all times in an eternal present rather than predicting future events from an earlier moment."
    ],
    [
      "Conditional necessity",
      "If a person is seen walking, it is necessary conditional on the true observation that they are walking, but walking need not be intrinsically necessary. Critics question whether timeless infallible knowledge fully resolves the freedom problem."
    ]
  ],
  "prompt": "Does knowing a choice differ from causing it?",
  "reading": [
    "The Consolation of Philosophy, Book V"
  ],
  "related": [
    "aquinas",
    "leibniz",
    "spinoza"
  ],
  "quiz": [
    [
      "How does Boethius understand divine eternity?",
      [
        "All times apprehended in an eternal present",
        "A very long but finite lifespan",
        "Ignorance of the future"
      ],
      0,
      "Correct: All times apprehended in an eternal present. If God knows that an action will occur, it cannot turn out otherwise while that knowledge is true. Does this make the action necessary or unfree?"
    ]
  ]
},
{
  "id": "husserl",
  "name": "Edmund Husserl",
  "dates": "1859–1938",
  "era": "Contemporary",
  "place": "Austria and Germany",
  "title": "Phenomenology and the Experience of Reality",
  "theme": "Mind",
  "minutes": 8,
  "year": 1913,
  "date": "1913",
  "event": "Ideas I",
  "bio": "Husserl studies the structures through which objects appear in experience.",
  "summary": "Reconstructed lesson. Husserl studies the structures through which objects appear in experience.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Intentionality",
      "Consciousness is typically consciousness of something: a perceived object, remembered event or imagined possibility. Phenomenology investigates how these objects are given."
    ],
    [
      "Epoché",
      "The natural attitude takes the world for granted. The phenomenological reduction brackets ordinary existential commitments in order to examine experience and its structures, not to deny that the world exists."
    ],
    [
      "Temporal consciousness",
      "A melody is heard through retention of just-past notes and anticipation of what follows. Critics question how far reflective description can establish universal structures or account for embodied and social life."
    ]
  ],
  "prompt": "How does a melody remain a unified experience rather than isolated sounds?",
  "reading": [
    "Ideas I, §§27–32, 84; Lectures on Internal Time-Consciousness"
  ],
  "related": [
    "descartes",
    "kant",
    "sartre"
  ],
  "quiz": [
    [
      "What is the epoché?",
      [
        "Bracketing ordinary existential commitments for inquiry",
        "Proving the world unreal",
        "Forgetting all past experiences"
      ],
      0,
      "Correct: Bracketing ordinary existential commitments for inquiry. Consciousness is typically consciousness of something: a perceived object, remembered event or imagined possibility. Phenomenology investigates how these objects are given."
    ]
  ]
},
{
  "id": "schopenhauer",
  "name": "Arthur Schopenhauer",
  "dates": "1788–1860",
  "era": "19th Century",
  "place": "Germany",
  "title": "The Will, Desire and Suffering",
  "theme": "Reality",
  "minutes": 8,
  "year": 1818,
  "date": "1818",
  "event": "The World as Will and Representation",
  "bio": "Schopenhauer interprets reality through representation and blind striving.",
  "summary": "Reconstructed lesson. Schopenhauer interprets reality through representation and blind striving.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Representation",
      "Following Kant in a distinctive way, Schopenhauer holds that the world as experienced is conditioned by the subject. He interprets the inner nature of reality as Will, not merely conscious personal choice."
    ],
    [
      "Desire and suffering",
      "Striving tends to produce dissatisfaction, temporary relief and renewed desire. Satisfaction may give way to boredom. Aesthetic contemplation, compassion and ascetic denial offer different forms of release."
    ],
    [
      "Objections",
      "The account may overgeneralize from suffering and understate meaningful activity, relationships and creative desire. Aristotle and Epicurus offer contrasting accounts of flourishing and pleasure."
    ]
  ],
  "prompt": "Can desire be valuable even before it is satisfied?",
  "reading": [
    "The World as Will and Representation, Books II–IV"
  ],
  "related": [
    "kant",
    "epicurus",
    "aristotle"
  ],
  "quiz": [
    [
      "What is Will in Schopenhauer’s metaphysics?",
      [
        "Blind striving underlying appearances",
        "Only deliberate human decisions",
        "A rational plan for universal happiness"
      ],
      0,
      "Correct: Blind striving underlying appearances. Following Kant in a distinctive way, Schopenhauer holds that the world as experienced is conditioned by the subject. He interprets the inner nature of reality as Will, not merely conscious personal choice."
    ]
  ]
},
{
  "id": "plato-gyges",
  "name": "Plato",
  "dates": "c. 428–348 BCE",
  "era": "Ancient",
  "place": "Athens, Greece",
  "title": "Justice, the Soul and the Ring of Gyges",
  "theme": "Ethics",
  "minutes": 8,
  "year": -380,
  "date": "c. 380 BCE",
  "event": "Republic, Book II",
  "bio": "Plato’s dialogue tests whether justice is valuable for its own sake.",
  "summary": "Reconstructed lesson. Plato’s dialogue tests whether justice is valuable for its own sake.",
  "sections": [
    [
      "Source note",
      "Reconstructed from a previously recorded study topic, not a verbatim transcript. The explanations, references and quiz are newly composed."
    ],
    [
      "Glaucon’s challenge",
      "A ring grants invisibility, allowing its wearer to act without ordinary detection or punishment. Glaucon argues that people may practice justice unwillingly because they fear suffering injustice."
    ],
    [
      "Socrates’ response",
      "The Republic develops an account of justice in the city and soul. A just soul has an ordered relationship among reason, spirit and appetite; injustice damages that order even when outwardly profitable."
    ],
    [
      "Objections",
      "The argument depends on whether psychic harmony is intrinsically good and whether it requires the particular political and psychological structures Plato proposes. Hobbes emphasizes enforceable cooperation; Rawls evaluates fair institutions."
    ]
  ],
  "prompt": "Would you act justly if nobody could discover your actions?",
  "reading": [
    "Republic, Books II and IV, especially 359c–360d"
  ],
  "related": [
    "plato",
    "hobbes",
    "rawls"
  ],
  "quiz": [
    [
      "What does the ring test?",
      [
        "Whether justice is valued independently of reputation and punishment",
        "Whether invisibility is physically possible",
        "Whether all laws are identical"
      ],
      0,
      "Correct: Whether justice is valued independently of reputation and punishment. A ring grants invisibility, allowing its wearer to act without ordinary detection or punishment. Glaucon argues that people may practice justice unwillingly because they fear suffering injustice."
    ]
  ]
},
{
  "id": "mill-harm-principle",
  "name": "John Stuart Mill",
  "dates": "1806–1873",
  "era": "19th Century",
  "place": "Britain",
  "title": "Liberty and the Harm Principle",
  "theme": "Politics",
  "minutes": 6,
  "year": 1859,
  "date": "1859",
  "event": "On Liberty",
  "bio": "Mill defended individual liberty against state coercion and social tyranny.",
  "summary": "Reconstructed lesson. Examine the limits of legitimate interference with individual freedom.",
  "sections": [
    [
      "Source note",
      "Reconstructed from the previously identified study topic, not a verbatim transcript."
    ],
    [
      "The harm principle",
      "Mill argues that coercion against a competent adult is justified to prevent harm to others, not merely because others think the adult's choices are unwise or immoral. Persuasion and criticism remain possible."
    ],
    [
      "Freedom of discussion",
      "Suppressing an opinion risks suppressing truth or losing the opportunity to understand why a true belief is justified. Mill also values experiments in living as opportunities for individual and social development."
    ],
    [
      "Limits and objections",
      "The distinction between self-regarding and other-regarding conduct is difficult because actions have indirect effects. Mill's principle does not automatically resolve which harms count or when restrictions are proportionate. Compare Hobbes on security and Rawls on equal basic liberties."
    ]
  ],
  "prompt": "When does a personal choice become a legitimate concern of society?",
  "reading": [
    "On Liberty, chapters I–IV"
  ],
  "related": [
    "mill",
    "hobbes",
    "rawls"
  ],
  "quiz": [
    [
      "What is the central justification for coercion under Mill's harm principle?",
      [
        "Preventing harm to others",
        "Protecting competent adults from every unwise choice",
        "Enforcing majority preferences"
      ],
      0,
      "Mill distinguishes preventing harm to others from paternalistic interference."
    ],
    [
      "Why does Mill defend open discussion?",
      [
        "Because all opinions are true",
        "Because criticism can reveal error and deepen understanding",
        "Because speech never causes harm"
      ],
      1,
      "Even a mistaken view may help expose weaknesses in received opinions."
    ]
  ]
}
];

const SCHOOLS = [
  ['Platonism', 'Ancient', 'Plato’s dialogues inspired traditions that treat intelligible structures as fundamental to knowledge and explanation. Plato’s successors developed these ideas in different directions.', ['plato', 'aristotle']],
  ['Aristotelianism', 'Ancient', 'Aristotle explains living things through their capacities, organization, and ends. His account of virtue centers on habituation and deliberation in a community.', ['aristotle', 'plato']],
  ['Epicureanism', 'Ancient', 'Atomism explains the natural world, and understanding nature can dispel debilitating fears. Friendship, prudence, and stable pleasures are central to a good life.', ['epicurus', 'aristotle']],
  ['Scholasticism', 'Medieval', 'Medieval university thinkers used close readings, objections, and replies to examine philosophy and theology. Thomas Aquinas adapted Aristotelian ideas to address questions about creation, causation, and natural law.', ['aristotle', 'leibniz']],
  ['Rationalism', 'Early Modern', 'Descartes, Spinoza, and Leibniz give reason a major role in reaching truths that cannot be established by the senses alone. They disagree sharply about how many substances there are.', ['descartes', 'spinoza', 'leibniz']],
  ['Empiricism', 'Early Modern', 'Locke, Berkeley, and Hume emphasize experience in explaining the origin or justification of ideas. Hume’s treatment of causation is a central point of departure for Kant.', ['kant', 'quine']],
  ['Critical philosophy', 'Enlightenment', 'Kant examines both the power and the limits of reason by asking what makes experience, knowledge, and moral obligation possible.', ['kant', 'leibniz']],
  ['Analytic philosophy', 'Contemporary', 'A broad tradition in which attention to logic, language, argument, or science helps clarify philosophical problems. Wittgenstein, Quine, and Chalmers exemplify different approaches within it.', ['wittgenstein', 'quine', 'chalmers']]
];

const CONCEPTS = [
  ['Forms', 'Reality', 'Plato appeals to stable intelligible standards to explain how imperfect instances can share a character. The challenge is to explain how particular things participate in a Form.', ['plato', 'aristotle']],
  ['Eudaimonia', 'Ethics', 'This ancient Greek term is often translated as flourishing. For Aristotle it is activity in accordance with excellence over a complete life.', ['aristotle', 'epicurus']],
  ['The death argument', 'Ethics', 'If harms must be experienced and death ends experience, being dead cannot be harmful. The deprivation view challenges the first premise by appealing to lost future goods.', ['epicurus']],
  ['The cogito', 'Knowledge', 'Even radical doubt confirms that the thinker exists in the act of doubting. A further argument is needed to establish the thinker’s nature.', ['descartes']],
  ['Substance monism', 'Reality', 'Spinoza holds that one substance exists in itself and is conceived through itself. Finite things are dependent modes of that reality.', ['spinoza', 'descartes', 'leibniz']],
  ['Sufficient reason', 'Reality', 'Leibniz argues that a contingent fact has a reason why it is so rather than otherwise. A dispute concerns whether the whole series of contingent things requires a reason of its own.', ['leibniz', 'spinoza']],
  ['Synthetic a priori', 'Knowledge', 'Kant calls judgments synthetic a priori when they add content beyond a definition yet can be justified independently of particular experiences.', ['kant', 'quine']],
  ['Language games', 'Language', 'Wittgenstein asks us to examine the activities in which utterances have a role, from giving instructions to telling jokes.', ['wittgenstein']],
  ['Confirmation holism', 'Knowledge', 'Observations test interconnected beliefs. When a prediction fails, the data can leave multiple options for where to revise the theory.', ['quine', 'kant']],
  ['The conceivability argument', 'Mind', 'A physical duplicate without experience is part of an argument against reductive physicalism. Critics question whether being ideally conceivable entails being possible.', ['chalmers', 'descartes']]
];

const EXTRA_EVENTS = [
  {year: -399, date: '399 BCE', event: 'Trial and death of Socrates', era: 'Ancient', detail: 'Plato’s Apology presents Socrates defending his practice of questioning fellow citizens and examining how they live.', related: 'plato'},
  {year: 1077, date: '1077–1078', event: 'Anselm writes the Proslogion', era: 'Medieval', detail: 'Anselm formulates an argument for God’s existence using the concept of that than which nothing greater can be conceived.', related: 'school/scholasticism'},
  {year: 1265, date: 'c. 1265–1274', event: 'Aquinas works on the Summa Theologiae', era: 'Medieval', detail: 'Aquinas arranges questions as articles, presenting objections before replies and drawing extensively on Aristotle.', related: 'school/scholasticism'},
  {year: 1748, date: '1748', event: 'Hume’s first Enquiry appears', era: 'Enlightenment', detail: 'Hume examines how our belief in causal connections depends on custom and how far reasoning can justify induction.', related: 'school/empiricism'}
];
