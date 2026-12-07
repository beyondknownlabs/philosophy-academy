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
},
{
  "id": "epicurus-death-deprivation",
  "philosopherId": "epicurus",
  "name": "Epicurus",
  "era": "Ancient",
  "theme": "Ethics",
  "title": "Death and the Deprivation Argument",
  "level": "Advanced",
  "minutes": 10,
  "summary": "Imagine two equally happy people who fall asleep without fear or pain. One wakes the following morning and lives another forty fulfilling years; the other never wakes.",
  "sections": [
    [
      "The problem",
      "Imagine two equally happy people who fall asleep without fear or pain. One wakes the following morning and lives another forty fulfilling years; the other never wakes. Neither experiences being dead, yet it seems natural to judge that the second person has lost something. Epicurus challenges this intuition. His philosophy aims to remove unnecessary fear, and fear of death can poison a life long before death arrives. We must distinguish dying, which can involve suffering, from being dead, which on his materialist account involves no sensation. His argument concerns the latter, not a denial that dying can hurt or that bereavement harms survivors."
    ],
    [
      "Reconstructing the argument",
      "The first premise is that good and evil for a person depend on sensation. The second is that death eliminates sensation. Therefore being dead cannot be good or bad for the deceased. The force of the argument rests on the first premise, not merely on the undeniable observation that a dead person feels nothing. If all welfare consists in experiences, an experience of nonexistence is impossible. But if welfare includes goods other than experiences, or if losing an opportunity can itself be bad, the conclusion no longer follows. This distinction separates an argument about the nature of welfare from a psychological recommendation not to fear an unavoidable event."
    ],
    [
      "The deprivation objection",
      "Nagel argues that death can be bad comparatively: it deprives someone of goods they would otherwise have enjoyed. Compare the actual life with a relevant possible longer life. The harm is not an unpleasant state after death, but the difference between the lives. Suppose a pianist permanently loses the ability to play while unconscious and never learns what happened. It is at least plausible that an important opportunity was lost even without awareness. The deprivation account also explains why premature death is often judged worse than death following a full life. It does not imply every extension of life is good; the additional years might contain overwhelming suffering."
    ],
    [
      "The timing and symmetry problems",
      "When is the deprivation bad for its subject? Before death, the person still exists; afterward, there is no subject to experience the harm. Some philosophers locate the harm at death, others evaluate the whole life comparatively, and others deny that every harm needs a precise time. Lucretius adds a symmetry challenge: why fear future nonexistence but not the centuries before birth? A deprivation theorist may reply that an earlier birth could have meant a different person, whereas continued life can preserve identity. Another reply appeals to our asymmetric concern for future opportunities. Neither reply automatically establishes that the asymmetry is rational rather than psychological."
    ],
    [
      "Competing accounts of the good",
      "Epicurean hedonism evaluates life through pleasure and freedom from distress. Aristotle understands flourishing through excellent activity across a life; Nozick's experience machine challenges whether pleasurable appearances suffice. Both alternatives give us reasons to take lost agency, relationships and achievements seriously even when their absence is not felt. Yet the Epicurean can distinguish valuing future goods now from claiming that their absence constitutes a harm after one ceases to exist. The disagreement is not settled by ordinary emotional reactions alone."
    ],
    [
      "Why it matters",
      "The practical conclusion may be more modest than either side initially suggests. We can coherently value continued life without imagining death as an endless painful experience. Conversely, removing fear of being dead need not mean treating premature death as insignificant. The philosophical task is to decide whether welfare is entirely experiential and whether counterfactual comparisons can establish harm without a continuing subject. Those questions also arise in debates about betrayal, missed opportunities and whether someone can be wronged without ever knowing it."
    ]
  ],
  "prompt": "Can death be a misfortune even if the person who dies never experiences it?",
  "reading": [
    "Epicurus, Letter to Menoeceus §§124–127",
    "Lucretius, On the Nature of Things III",
    "Thomas Nagel, Death (1970)"
  ],
  "related": [
    "epicurus",
    "nozick",
    "aristotle"
  ],
  "quiz": [
    [
      "Which premise is most disputed?",
      [
        "All personal harms require sensation",
        "Death ends sensation",
        "People sometimes fear death"
      ],
      0,
      "The deprivation objection directly challenges experientialism."
    ],
    [
      "What does deprivation compare?",
      [
        "Two sensations after death",
        "Actual life and relevant possible continued life",
        "Different people's wealth"
      ],
      1,
      "The comparison concerns goods the same person could have had."
    ],
    [
      "What is the timing problem?",
      [
        "How long dying takes",
        "When a harm without a surviving subject occurs",
        "Whether clocks continue after death"
      ],
      1,
      "The problem concerns locating the harm, not measuring dying."
    ],
    [
      "Who develops the prenatal symmetry argument?",
      [
        "Nozick",
        "Aristotle",
        "Lucretius"
      ],
      2,
      "Lucretius compares nonexistence before birth and after death."
    ],
    [
      "Which conclusion is compatible with deprivation?",
      [
        "Death must feel painful",
        "Premature death can be bad without being experienced",
        "Every additional year is necessarily good"
      ],
      1,
      "Lost future goods can matter without posthumous suffering."
    ]
  ]
},
{
  "id": "wittgenstein-private-language",
  "philosopherId": "wittgenstein",
  "name": "Ludwig Wittgenstein",
  "era": "Contemporary",
  "theme": "Language",
  "title": "The Private Language Argument",
  "level": "Advanced",
  "minutes": 10,
  "summary": "A secret diary written in ordinary English is not a private language in Wittgenstein's technical sense. Other people could in principle learn the code, and the writer can check its use against established rules.",
  "sections": [
    [
      "What private means",
      "A secret diary written in ordinary English is not a private language in Wittgenstein's technical sense. Other people could in principle learn the code, and the writer can check its use against established rules. The proposed private language is stronger: its words refer to sensations accessible in principle only to one speaker, and the speaker attempts to fix their meaning by attending to those sensations alone. The issue is not whether people have experiences others cannot directly share. It is whether an exclusively private act of association can establish a rule governing future applications of a sign."
    ],
    [
      "The diary experiment",
      "Suppose you experience a distinctive sensation and write S in a diary. You concentrate on the sensation to associate the sign with it. Tomorrow you experience something and write S again. How do you know that you have applied the sign to the same kind of sensation? You might remember the original experience, but merely appealing to another impression of remembering does not obviously supply a standard independent of your current conviction. If whatever seems correct automatically counts as correct, the contrast between following a rule and failing to follow it disappears. The argument asks what makes the initial association normative rather than merely causal."
    ],
    [
      "Rules and correctness",
      "A rule is not simply a pattern in what someone happens to do. A person can make a mistake even if confident. An explicit interpretation of a rule may itself need interpretation, so an endless chain of explanations cannot by itself settle what counts as following it. Wittgenstein directs attention toward learned techniques, practices and criteria that give judgments their role. This does not require a person to consult a committee before using a word. Someone alone can calculate correctly because the activity has standards that do not reduce to their present feeling of correctness. The solitary mathematician differs from the imagined speaker who has no such distinction available."
    ],
    [
      "Pain and the beetle",
      "Ordinary pain language poses a tempting objection: surely only I feel my pain. Wittgenstein does not infer that sensations are unreal. His example of boxes whose contents nobody else can inspect asks whether the hidden object is what gives a shared word its meaning. A word can have a stable use in activities of expressing pain, requesting help, describing injuries and learning distinctions even if experiences differ. The point concerns the grammar of sensation language, not a scientific claim that sensations are identical between people. Public criteria are not necessarily conclusive evidence for every individual experience."
    ],
    [
      "Objections and interpretations",
      "A critic may propose a reliable inner recognitional capacity, analogous to recognizing a face. The challenge is explaining what counts as reliable or mistaken without simply restating that it seems right. Some interpreters argue that Wittgenstein requires a community; others understand him as requiring standards of practice that need not involve other people on each occasion. Kripke's influential skeptical reading presents a broader problem about what fixes meaning across future applications, but it is disputed whether this is Wittgenstein's own conclusion. We should not equate the argument with behaviorism or the claim that no solitary person could ever use language."
    ],
    [
      "Connections and significance",
      "Descartes begins inquiry from first-person certainty; Wittgenstein asks how the concepts used in such inquiry acquire meaning. Ockham's account of general terms challenges unnecessary abstract entities, whereas Wittgenstein examines use rather than offering a rival metaphysical inventory. The later Wittgenstein's method is to inspect concrete linguistic activities instead of assuming that every word names an object. The result is a challenge to a picture of meaning as a private mental item attached to a sign. It matters for philosophy of mind because it distinguishes the privacy of experience from the alleged privacy of the standards that make talk about experience intelligible."
    ]
  ],
  "prompt": "Could a sign have a determinate meaning if nothing could distinguish correct use from apparent correct use?",
  "reading": [
    "Wittgenstein, Philosophical Investigations §§198–202, 243–271, 293",
    "Kripke, Wittgenstein on Rules and Private Language (1982)"
  ],
  "related": [
    "wittgenstein",
    "descartes",
    "ockham"
  ],
  "quiz": [
    [
      "What makes the proposed language private?",
      [
        "It uses a secret password",
        "Its standards depend solely on inaccessible private sensations",
        "It is spoken quietly"
      ],
      1,
      "Secrecy is not the technical issue."
    ],
    [
      "What is the diary problem?",
      [
        "A lack of ink",
        "The absence of a distinction between seeming right and being right",
        "Memory never works"
      ],
      1,
      "Correctness must have a role beyond present conviction."
    ],
    [
      "Does the argument deny pain exists?",
      [
        "Yes",
        "Only in animals",
        "No"
      ],
      2,
      "It investigates meaning, not the existence of sensations."
    ],
    [
      "Why can a solitary calculator follow a rule?",
      [
        "Calculation has learned standards",
        "Every result is correct",
        "Someone must be watching"
      ],
      0,
      "Solitude is compatible with established standards."
    ],
    [
      "How should Kripke's interpretation be treated?",
      [
        "As uncontested",
        "As an influential but disputed reading",
        "As unrelated to rules"
      ],
      1,
      "It is influential but not identical by stipulation to Wittgenstein's view."
    ]
  ]
},
{
  "id": "quine-underdetermination",
  "philosopherId": "quine",
  "name": "W. V. O. Quine",
  "era": "Contemporary",
  "theme": "Knowledge",
  "title": "Underdetermination and the Duhem–Quine Thesis",
  "level": "Advanced",
  "minutes": 10,
  "summary": "Suppose an astronomical theory predicts a planet will appear at a particular position, but observations disagree. The calculation depends on the theory, estimates of initial conditions, assumptions about other bodies and the reliability of instruments.",
  "sections": [
    [
      "A failed prediction",
      "Suppose an astronomical theory predicts a planet will appear at a particular position, but observations disagree. The calculation depends on the theory, estimates of initial conditions, assumptions about other bodies and the reliability of instruments. The failure tells us that something in the combination is wrong, but not immediately which component. This is a problem about the logic of testing, not a claim that observation is useless. It explains why responsible scientists often investigate equipment and background assumptions before abandoning an otherwise successful theory."
    ],
    [
      "The logical structure",
      "Let H be the hypothesis, A the auxiliary assumptions and O the predicted observation. If H and A together imply O, then observing not-O licenses the conclusion that H and A are not both true. It does not entail not-H alone. An auxiliary assumption might instead be false. Duhem developed this challenge particularly in the context of physical experiments. Quine generalized the interconnected character of testing to a wider network of beliefs. Their views are related but not interchangeable: Duhem's historical scope and Quine's broader epistemological commitments differ."
    ],
    [
      "Two kinds of underdetermination",
      "Holist underdetermination concerns which part of a tested conjunction to revise. Contrastive underdetermination concerns whether distinct theories can fit the same available evidence. Sometimes more evidence could settle the disagreement; in stronger cases competing formulations might remain empirically equivalent even in principle. Do not infer the strongest thesis from ordinary temporary uncertainty. A researcher may have multiple compatible explanations today without there being equally successful alternatives forever. Distinguishing these claims is crucial because their implications for scientific realism differ considerably."
    ],
    [
      "Popper and falsification",
      "Popper argues that scientific claims should expose themselves to possible empirical failure. A universal claim cannot be verified conclusively by a finite sample, but a genuine counterinstance is logically inconsistent with it. The Duhem–Quine problem shows why recognizing a counterinstance in practice requires judgments about instruments and other assumptions. Popper was aware that testing involves methodological choices; he opposed immunizing theories through adjustments that reduce testability. His view remains useful as a norm of critical inquiry even if experiments rarely deliver an isolated logically decisive verdict."
    ],
    [
      "How evidence still constrains us",
      "Scientists can compare explanations using predictive success, independent tests of auxiliaries, coherence with other established results, explanatory scope and simplicity. A modification that predicts a previously unexpected observation is more impressive than one devised solely to accommodate a known anomaly. Yet these standards can conflict: a simpler theory may have less predictive accuracy, and an elegant theory may be false. There is no general algorithm that guarantees the correct revision. Kuhn emphasizes how shared research practices influence judgments during crises; this does not establish that all judgments are arbitrary."
    ],
    [
      "Realism and the limits of the argument",
      "A scientific realist may accept that evidence is not deductively sufficient while arguing that the best explanation of sustained predictive success is approximate truth about unobservable structures. An empiricist may instead regard empirical adequacy as sufficient for accepting a theory. Quine's image of a revisable network invites us to evaluate beliefs in their wider setting. The crucial distinction is between being able to preserve a theory by making some adjustment and having good reasons to do so. Underdetermination limits certainty; it need not abolish rational comparison. The lesson is especially valuable when evaluating claims that any evidence against a belief can always be explained away."
    ]
  ],
  "prompt": "When is revising an auxiliary assumption legitimate rather than an attempt to protect a favorite theory?",
  "reading": [
    "Duhem, The Aim and Structure of Physical Theory, Part II, chapter VI",
    "Quine, Two Dogmas of Empiricism §§5–6",
    "Popper, The Logic of Scientific Discovery"
  ],
  "related": [
    "quine",
    "popper",
    "kuhn",
    "hume"
  ],
  "quiz": [
    [
      "What follows from a failed joint prediction?",
      [
        "The hypothesis alone is false",
        "At least one tested assumption is false",
        "All observations are unreliable"
      ],
      1,
      "The conjunction is contradicted, not automatically an individual premise."
    ],
    [
      "What is contrastive underdetermination?",
      [
        "Different theories fit the same evidence",
        "Instruments cannot be tested",
        "Every theory is false"
      ],
      0,
      "The evidence may not distinguish rivals."
    ],
    [
      "What does Popper emphasize?",
      [
        "Final verification",
        "Risky tests and criticism",
        "Avoiding predictions"
      ],
      1,
      "Falsifiability requires exposure to possible failure."
    ],
    [
      "What makes a revision especially informative?",
      [
        "It only repeats the anomaly",
        "It prohibits independent tests",
        "It yields successful novel predictions"
      ],
      2,
      "Novel predictions help distinguish a fruitful adjustment from ad hoc repair."
    ],
    [
      "Does underdetermination prove all theories equally rational?",
      [
        "No",
        "Yes",
        "Only in physics"
      ],
      0,
      "Comparative evidence and methodological standards still matter."
    ]
  ]
},
{
  "id": "leibniz-brute-facts",
  "philosopherId": "leibniz",
  "name": "Gottfried Wilhelm Leibniz",
  "era": "Early Modern",
  "theme": "Reality",
  "title": "Necessity, Contingency and Brute Facts",
  "level": "Advanced",
  "minutes": 10,
  "summary": "We explain a broken window by a thrown stone, the throw by someone's action, and the action by earlier circumstances. Leibniz asks whether such explanations ultimately answer why there is a world in which any of these events occur.",
  "sections": [
    [
      "The question behind explanations",
      "We explain a broken window by a thrown stone, the throw by someone's action, and the action by earlier circumstances. Leibniz asks whether such explanations ultimately answer why there is a world in which any of these events occur. The question is not simply what happened before the earliest physical event. Even an eternal universe would raise the issue of why that universe exists rather than another possible arrangement or none. This moves from ordinary causal explanation toward a metaphysical demand for a sufficient reason."
    ],
    [
      "Two kinds of truth",
      "A necessary truth could not have been false. In Leibniz's account, truths of reason are grounded in principles such as noncontradiction. A contingent truth is true but its opposite is possible without contradiction. Leibniz distinguishes the fact that an event has an explanation from the claim that its opposite is impossible. He allows that a reason can incline a choice without making the alternative logically contradictory. This distinction becomes difficult when a perfect being is said necessarily to choose the best world: if the reasons determine the choice uniquely, in what sense could another world exist? Interpreters disagree about how successfully Leibniz preserves contingency."
    ],
    [
      "The sufficient-reason argument",
      "A simplified reconstruction begins with the claim that every contingent fact has a sufficient reason. The existence of the contingent world is itself treated as a contingent fact. Its complete reason cannot consist merely in another unexplained contingent fact. Leibniz therefore seeks a necessary ground, whose existence does not depend on a further contingent cause. This is a cosmological argument in the sense that it proceeds from the world's existence, not from an empirical estimate of its age. Further reasoning is required to identify the ground with a personal, perfect God; the bare argument does not establish every theological attribute."
    ],
    [
      "Can the principle be justified?",
      "The principle is attractive because inquiry routinely asks why one outcome occurred rather than another. But success in explaining many facts does not deductively establish that all facts must have explanations. An argument that unexplained facts are impossible might itself presuppose the principle. A defender may regard sufficient reason as a fundamental rational commitment or argue that denying it undermines confidence in inquiry. An opponent can distinguish the methodological value of seeking explanations from the metaphysical assertion that reality contains no brute facts. The burden is to establish the stronger claim rather than merely repeat the weaker one."
    ],
    [
      "Infinite regress and alternatives",
      "Explaining each member of a series through another member might seem sufficient. Hume's Dialogues raises the worry that once individual parts are explained, demanding another cause for the whole may be unnecessary. A Leibnizian can reply that explanations conditional on earlier members leave the existence of the entire structure open. Russell's willingness to treat the universe as simply there challenges this demand directly. Aquinas's essentially ordered causal arguments differ from Leibniz's emphasis on contingent existence and sufficient reason. Spinoza offers a contrasting necessitarian framework in which things follow from the nature of the single substance."
    ],
    [
      "The unresolved cost",
      "A brute-fact position accepts a stopping point without an ultimate explanation. A necessary-ground position must explain why its proposed ground is genuinely necessary and whether it provides the right kind of explanation for contingent reality. Calling something necessary is not enough to demonstrate necessity. Each view faces a different explanatory cost. This debate helps distinguish a scientific question about physical laws from a metaphysical question about why those laws or any reality obtain. The reasonable conclusion is not that one side is obviously irrational, but that the dispute depends on substantive commitments about explanation and possibility."
    ]
  ],
  "prompt": "Would an explanation of every member of an infinite series explain why that series exists at all?",
  "reading": [
    "Leibniz, Monadology §§31–39",
    "Principles of Nature and Grace §§7–8",
    "Hume, Dialogues Concerning Natural Religion IX",
    "Russell and Copleston debate (1948)"
  ],
  "related": [
    "leibniz",
    "spinoza",
    "aquinas",
    "hume"
  ],
  "quiz": [
    [
      "What is a contingent truth?",
      [
        "A truth whose opposite is possible",
        "A false statement",
        "A logical contradiction"
      ],
      0,
      "Contingency concerns modal status, not actual falsity."
    ],
    [
      "What does sufficient reason require?",
      [
        "Every reason is known",
        "An explanation why the fact obtains rather than otherwise",
        "Every event has a prior temporal event"
      ],
      1,
      "The principle concerns explanatory grounds."
    ],
    [
      "Does an eternal universe automatically answer Leibniz?",
      [
        "Yes",
        "Only if infinite",
        "No"
      ],
      2,
      "An eternal series may still prompt the question why it exists."
    ],
    [
      "What is a brute fact?",
      [
        "An unexplained fact with no further explanation",
        "A logically false fact",
        "A fact about animals"
      ],
      0,
      "The brute-fact view denies a universal demand for further explanation."
    ],
    [
      "What remains after positing a necessary ground?",
      [
        "Nothing to establish",
        "A demonstration of its necessity and explanatory role",
        "A calculation of the universe's age"
      ],
      1,
      "The proposed ground must be independently defended."
    ]
  ]
},
{
  "id": "chalmers-mary-zombies",
  "philosopherId": "chalmers",
  "name": "David Chalmers",
  "era": "Contemporary",
  "theme": "Mind",
  "title": "Mary’s Room and Philosophical Zombies",
  "level": "Advanced",
  "minutes": 10,
  "summary": "A neuroscientist can describe how light stimulates receptors, how neural networks distinguish wavelengths and how a person reports seeing red. Chalmers asks why these processes are accompanied by subjective experience at all.",
  "sections": [
    [
      "The explanatory gap",
      "A neuroscientist can describe how light stimulates receptors, how neural networks distinguish wavelengths and how a person reports seeing red. Chalmers asks why these processes are accompanied by subjective experience at all. The explanatory gap is not simply a missing detail about the mechanisms of perception. It concerns whether a complete account of physical structure and function would logically or metaphysically settle the facts about what experience feels like. Two thought experiments bring different aspects of this issue into focus: Frank Jackson's Mary and Chalmers's philosophical zombie."
    ],
    [
      "Mary's knowledge argument",
      "Mary is a scientist who has learned all the physical information about color vision while living in a black-and-white environment. When she first sees a red object, it seems she learns something: what red looks like. The argument begins by supposing that before release she knows all physical facts. If she acquires a new factual truth afterward, then not all truths are physical facts. The crucial issue is whether her new epistemic achievement is factual knowledge of a previously unknown fact, rather than an ability, acquaintance or new way of representing something she already knew. Jackson himself later rejected his original anti-physicalist conclusion."
    ],
    [
      "The ability and concept responses",
      "One physicalist reply holds that Mary gains abilities such as recognizing, remembering and imagining red experiences. Another grants that she gains knowledge in a new experiential mode but denies that the fact known is nonphysical. Someone can know that a person is a particular individual under one description yet discover the same identity under another. Phenomenal-concept approaches attempt to explain why first-person concepts seem independent of physical descriptions even if both pick out physical properties. Critics argue that these replies may merely rename the gap rather than explain why experience occurs."
    ],
    [
      "The zombie argument",
      "A philosophical zombie is a hypothetical complete physical duplicate of a conscious human, including its behavior and verbal reports, but lacking phenomenal experience. The argument is not that actual people are zombies. Its proposed structure is that such a duplicate is ideally conceivable, that the relevant conceivability entails metaphysical possibility, and that a possible physical duplicate without experience contradicts physicalism's claim that physical facts necessitate phenomenal facts. Each step is contestable. A description that seems coherent may conceal a contradiction or an identity discoverable only through investigation. Chalmers develops a sophisticated account of conceivability rather than relying on casual imagination."
    ],
    [
      "What alternative theories offer",
      "Reductive physicalism seeks an account on which phenomenal facts are constituted by or reducible to physical facts. Nonreductive physicalist approaches vary and may accept explanatory limits without adding independent fundamental properties. Property dualism treats phenomenal properties as distinct and may posit fundamental psychophysical laws. Panpsychist theories locate experiential or proto-experiential aspects at a fundamental level, but face the combination problem of explaining unified consciousness. Dennett-style approaches challenge assumptions about ineffable private qualia and ask whether functional and interpretive explanations exhaust the legitimate questions. These positions should not be collapsed into a simple choice between brain science and immaterial souls."
    ],
    [
      "Why the arguments remain open",
      "Mary tests the relation between kinds of knowledge; zombies test the modal dependence of experience on the physical. Neither is an experimental demonstration of a nonphysical substance. A physicalist can accept an epistemic gap while denying an ontological gap. A dualist must explain how phenomenal properties fit into a causal account of the world, especially if physical events already have sufficient physical causes. The strongest assessment separates what the thought experiments reveal about our concepts from what they establish about reality. The question is whether a complete explanation must make consciousness intelligible from physical facts alone, or whether consciousness belongs among the fundamental facts that explanation presupposes."
    ]
  ],
  "prompt": "If Mary gains something when seeing red, what exactly must that something be for physicalism to be false?",
  "reading": [
    "Jackson, Epiphenomenal Qualia (1982)",
    "Chalmers, The Conscious Mind chapter 3",
    "Lewis, What Experience Teaches (1988)"
  ],
  "related": [
    "chalmers",
    "descartes",
    "wittgenstein"
  ],
  "quiz": [
    [
      "Who introduced Mary?",
      [
        "David Chalmers",
        "Frank Jackson",
        "René Descartes"
      ],
      1,
      "Jackson formulated the knowledge argument."
    ],
    [
      "What does the ability reply claim?",
      [
        "Mary acquires practical abilities",
        "Mary already saw red",
        "Colors are unreal"
      ],
      0,
      "New abilities need not imply new nonphysical facts."
    ],
    [
      "What defines a philosophical zombie?",
      [
        "Unusual behavior",
        "A physical duplicate without phenomenal experience",
        "A person without memory"
      ],
      1,
      "The hypothetical duplicate preserves physical and behavioral facts."
    ],
    [
      "Which inference is disputed?",
      [
        "Experience implies reporting",
        "Conceivability entails the relevant possibility",
        "Physical systems have structure"
      ],
      1,
      "The modal bridge requires argument."
    ],
    [
      "What is the combination problem associated with?",
      [
        "Panpsychism",
        "Utilitarianism",
        "Nominalism"
      ],
      0,
      "It concerns how fundamental experiential aspects form unified subjects."
    ]
  ]
},
{
  "id": "descartes-cartesian-circle",
  "philosopherId": "descartes",
  "name": "René Descartes",
  "era": "Early Modern",
  "theme": "Knowledge",
  "title": "The Cartesian Circle",
  "level": "Advanced",
  "minutes": 10,
  "summary": "Descartes's methodological doubt is more demanding than everyday caution. He considers whether even apparently obvious reasoning might be unreliable under a radical skeptical hypothesis.",
  "sections": [
    [
      "From doubt to a foundation",
      "Descartes's methodological doubt is more demanding than everyday caution. He considers whether even apparently obvious reasoning might be unreliable under a radical skeptical hypothesis. The cogito survives because the attempt to doubt one's existence as a thinker confirms that existence while the thought occurs. But a moment of self-certainty does not automatically guarantee mathematics, the existence of an external world or the reliability of memory. Descartes needs a way to extend certainty beyond that immediate act. His proposed route through the existence of a nondeceiving God gives rise to the Cartesian Circle."
    ],
    [
      "The apparent circularity",
      "In the Third Meditation, Descartes uses ideas and principles he takes to be clearly and distinctly perceived to argue for God's existence. He subsequently appeals to God's perfection and nondeceptiveness to vindicate the general reliability of clear and distinct perceptions. The apparent circle can be stated as follows: reliable clear and distinct reasoning establishes God; God establishes the reliability of clear and distinct reasoning. If the first step requires the same guarantee supplied only by the second, the proof seems to presuppose what it is meant to establish. This concern was raised by early objectors, including Antoine Arnauld."
    ],
    [
      "Why the circle matters",
      "Not all circularity is equally problematic. A deductive argument can be valid while assuming its conclusion, but it fails to persuade someone who doubts that conclusion. Descartes's project is especially vulnerable because he seeks a foundation capable of defeating radical doubt. An ordinary argument about the reliability of eyesight may reasonably rely on other faculties. But a proof of the general reliability of reason appears to leave fewer independent resources. The difficulty concerns epistemic justification, not merely arranging the Meditations in a different order or accusing Descartes of an elementary logical mistake."
    ],
    [
      "An influential reply",
      "Descartes distinguishes the certainty available while directly attending to a clear and distinct perception from the stable knowledge available when one no longer attends to its proof. On one interpretation, present intellectual insight is irresistible or self-warranting; divine assurance is needed for remembered conclusions and the general rule. The argument for God can then employ immediate insights without assuming the later guarantee. This avoids a simple formal circle if the distinction is defensible. A critic asks whether a complex proof can really be apprehended without memory and whether immediate certainty is sufficiently reliable under the original skeptical hypothesis."
    ],
    [
      "Alternative readings and comparisons",
      "Some interpreters distinguish psychological inability to doubt from objective epistemic justification. Feeling unable to doubt a proposition may not establish its truth. Others argue that the skeptical hypothesis targets only beliefs considered indirectly, leaving certain present insights untouched. These readings change the apparent severity of the circle, so it is misleading to declare the problem conclusively solved or universally fatal. Hume takes a different route by examining the natural formation of beliefs rather than seeking Cartesian certainty. Quine understands justification through a revisable network, which avoids the demand for an absolutely independent starting point but raises questions about circular support of a different kind."
    ],
    [
      "The general lesson",
      "Any attempt to certify a cognitive method faces a question about which methods are permitted in the certification. A complete external validation of reason seems impossible if every proof must use some reasoning. That observation does not automatically vindicate Descartes's particular theological argument. It does suggest that a modest account of rational trust may be more defensible than a demand for proof from nowhere. The Cartesian Circle remains important because it forces us to distinguish self-evidence, psychological certainty, truth and durable justification. A useful test is to identify exactly which kind of certainty the argument for God requires and which kind the divine guarantee is intended to provide."
    ]
  ],
  "prompt": "Could a method establish its own reliability without relying on that reliability in the proof?",
  "reading": [
    "Descartes, Meditations III–V",
    "Second and Fourth Objections and Replies",
    "SEP, Descartes’ Epistemology"
  ],
  "related": [
    "descartes",
    "spinoza",
    "plato"
  ],
  "quiz": [
    [
      "What is the apparent circle?",
      [
        "God and clear perceptions are used to guarantee one another",
        "The earth moves in a circle",
        "The cogito denies thought"
      ],
      0,
      "The concern is mutual epistemic dependence."
    ],
    [
      "Who raised an early objection?",
      [
        "Aristotle",
        "Antoine Arnauld",
        "John Rawls"
      ],
      1,
      "Arnauld discusses the problem in the Fourth Objections."
    ],
    [
      "What distinction supports a reply?",
      [
        "Body versus society",
        "Present insight versus remembered knowledge",
        "Pleasure versus pain"
      ],
      1,
      "The guarantee may concern stable knowledge rather than immediate insight."
    ],
    [
      "Does psychological certainty alone establish truth?",
      [
        "Always",
        "Only in mathematics",
        "Not automatically"
      ],
      2,
      "Confidence and objective justification are distinct."
    ],
    [
      "What is the deeper issue?",
      [
        "Whether reasoning can establish its reliability",
        "Whether Descartes invented geometry",
        "Whether memory is always false"
      ],
      0,
      "The problem generalizes beyond the theological argument."
    ]
  ]
},
{
  "id": "spinoza-necessity-agency",
  "philosopherId": "spinoza",
  "name": "Baruch Spinoza",
  "era": "Early Modern",
  "theme": "Reality",
  "title": "Necessity, Agency and Human Freedom",
  "level": "Advanced",
  "minutes": 10,
  "summary": "Suppose someone insults you and you immediately respond angrily. Later you understand why the insult mattered, recognize the person's motives and choose a more constructive response to a similar situation.",
  "sections": [
    [
      "A different concept of freedom",
      "Suppose someone insults you and you immediately respond angrily. Later you understand why the insult mattered, recognize the person's motives and choose a more constructive response to a similar situation. Both reactions have causes. Yet the second seems freer because it expresses understanding rather than an uncontrolled impulse. Spinoza uses a conception of freedom that does not require an uncaused choice. His account challenges the assumption that determinism must make every distinction between agency and passivity meaningless."
    ],
    [
      "Necessity and substance",
      "Spinoza's metaphysics holds that finite things are modes of the one infinite substance, God or Nature. Things follow from the necessity of divine nature; they are not independent creations governed by an external chooser. In Ethics I, freedom in its strict sense belongs to what exists and acts from the necessity of its own nature. Human beings are finite and depend on many external causes, so absolute independence is not available to them. The question is whether they can nevertheless become more active through the character of their causal participation."
    ],
    [
      "Why free will seems obvious",
      "People are conscious of many desires and decisions but ignorant of the causes that produce them. This combination can generate the impression that choices arise independently of causal necessity. Spinoza's famous image of a stone that would believe itself free if conscious of its motion illustrates the gap between awareness of an impulse and understanding its origin. The argument does not show that deliberation is unreal. Deliberation is itself part of the causal order, capable of changing what happens. Determinism should therefore be distinguished from fatalism, according to which the outcome occurs regardless of our efforts."
    ],
    [
      "Action, passion and adequate ideas",
      "Spinoza calls us active insofar as something follows from our nature of which we are an adequate cause, and passive insofar as we are only a partial cause. In the mental domain, adequate ideas express a fuller understanding of causal relations. Recognizing the causes of an emotion can transform our relationship to it; an affect understood clearly is no longer a passion in precisely the same respect. This is not a promise that reasoning instantly eliminates powerful emotions. In the Ethics, affects are overcome through stronger contrary affects, and finite people remain vulnerable to forces beyond their control. Freedom is a matter of degree."
    ],
    [
      "Objections and rival accounts",
      "A libertarian about free will might argue that genuine responsibility requires alternative possibilities or an agent's power to originate an action in a stronger sense. Spinoza instead relocates freedom in rational activity. A contemporary compatibilist may similarly distinguish acting from one's reasons from acting under coercion, but need not accept Spinoza's monism or necessitarianism. Stoic thinkers likewise connect freedom with rational judgment, though their metaphysics and ethics differ. Descartes attributes a more extensive role to the will; Leibniz distinguishes necessity from reasons that incline without necessitating. These contrasts help locate Spinoza's distinctive proposal."
    ],
    [
      "Ethical consequences",
      "Understanding why people act destructively can reduce vindictive hatred without requiring that society tolerate harmful conduct. Protection, education and institutional incentives can still affect behavior. A critic may ask whether this account preserves desert or replaces it with a forward-looking conception of responsibility. Another concern is that rational understanding depends partly on favorable material and social conditions, making freedom unevenly available. The practical value of Spinoza's view is its insistence that knowing causes can expand agency. The unresolved philosophical question is whether this richer form of activity deserves the name freedom if the entire causal order could not have been otherwise."
    ]
  ],
  "prompt": "If understanding the causes of an action changes how it arises, can it increase freedom without making the action uncaused?",
  "reading": [
    "Spinoza, Ethics I definitions 7 and proposition 29",
    "II proposition 48",
    "III definitions 1–2",
    "IV preface",
    "V proposition 3"
  ],
  "related": [
    "spinoza",
    "descartes",
    "epictetus",
    "leibniz"
  ],
  "quiz": [
    [
      "What is strict freedom for Spinoza?",
      [
        "Acting from the necessity of one's own nature",
        "Acting without any reason",
        "Choosing randomly"
      ],
      0,
      "Freedom is contrasted with external determination."
    ],
    [
      "Why do people believe choices are uncaused?",
      [
        "They understand every cause",
        "They know desires but often not their causes",
        "They have no desires"
      ],
      1,
      "Awareness of an impulse differs from causal knowledge."
    ],
    [
      "Does determinism entail fatalism?",
      [
        "Yes",
        "Only for humans",
        "No"
      ],
      2,
      "Deliberation and action can be causally effective."
    ],
    [
      "What increases activity?",
      [
        "Ignorance",
        "Adequate understanding",
        "External coercion"
      ],
      1,
      "Adequate ideas support greater activity."
    ],
    [
      "Which claim is not required by contemporary compatibilism?",
      [
        "Agency can coexist with determinism",
        "Spinoza's substance monism",
        "Reasons can guide action"
      ],
      1,
      "Compatibilism does not entail his entire metaphysics."
    ]
  ]
},
{
  "id": "kant-categorical-imperative",
  "philosopherId": "kant",
  "name": "Immanuel Kant",
  "era": "Enlightenment",
  "theme": "Ethics",
  "title": "The Categorical Imperative",
  "level": "Advanced",
  "minutes": 10,
  "summary": "A hypothetical imperative gives a requirement conditional on a goal: if you want to pass an examination, study. Someone who abandons that goal can escape the corresponding requirement.",
  "sections": [
    [
      "Why morality cannot depend on preference",
      "A hypothetical imperative gives a requirement conditional on a goal: if you want to pass an examination, study. Someone who abandons that goal can escape the corresponding requirement. Kant argues that moral obligation is different. The duty not to deceive another person for selfish advantage does not disappear merely because honesty conflicts with one's desires. He therefore seeks a categorical imperative, a principle binding rational agents independently of their contingent preferences. This is not a command to ignore every consequence, but a claim about the source and authority of moral requirements."
    ],
    [
      "Good will and moral worth",
      "Kant regards a good will as good without qualification. Talents, wealth and even happiness can be used badly if the will directing them is corrupt. An action can conform to duty without being performed from duty. For example, a merchant might charge fair prices only to protect a profitable reputation. The outward action is right, yet its motive may not exemplify the distinctive moral worth of acting because it is one's duty. This does not mean Kant thinks kindness must be emotionally unpleasant. Inclination can coexist with duty; the question is which reason determines the will."
    ],
    [
      "Universal law and maxims",
      "A maxim is a subjective principle of action, typically specifying circumstances, an action and its purpose. Kant asks whether one can will the maxim as a universal law. Consider promising repayment while intending not to repay in order to obtain money. Universal acceptance of this principle would undermine the practice of credible promising on which the plan relies. This is often explained as a contradiction in conception. Other maxims may describe conceivable worlds that a rational agent cannot consistently will, such as refusing all help to others while potentially needing help oneself. Kant connects these distinctions with perfect and imperfect duties, though details of the test are disputed."
    ],
    [
      "Humanity and autonomy",
      "The humanity formulation requires treating rational nature, in oneself and others, as an end and never merely as a means. Everyday cooperation uses people as means in an innocuous sense: a customer relies on a baker, who relies on payment. The prohibition concerns treating persons merely as instruments, as in deception that prevents informed participation. Autonomy is not permission to do whatever one wants. It is rational self-legislation according to principles that can apply universally. The kingdom of ends imagines a systematic union of rational beings under shared laws."
    ],
    [
      "Objections and replies",
      "One objection is that universalization depends on how the maxim is formulated. A self-serving agent might introduce arbitrary qualifications to make wrongdoing appear universalizable. A Kantian must explain why morally relevant descriptions exclude such opportunistic exceptions. Another objection concerns conflicts of duties, illustrated by cases in which truthfulness threatens an innocent person. Kant's own stringent treatment of lying has generated sustained criticism; contemporary Kantians differ in their responses. A third concern is that a focus on duty may neglect relationships, sympathy and the practical consequences of decisions. Defenders reply that respect for persons can support duties of beneficence and attention to circumstances."
    ],
    [
      "Comparison and application",
      "Mill evaluates actions and rules through their relation to happiness; Kant emphasizes principles that respect rational agents regardless of aggregate benefit. Aristotle examines the virtues and practical judgment involved in flourishing, while Kant focuses on the authority of moral law. Rawls adapts ideas of free and equal persons to political institutions without simply reproducing Kant's ethics. The distinctive question Kant asks is whether the reason for my action could be a reason for anyone similarly situated, and whether my conduct respects others as agents. The test is demanding because it challenges the temptation to make exceptions for oneself rather than merely instructing people to obey existing conventions."
    ]
  ],
  "prompt": "How narrowly may a person describe a maxim before the universalization test becomes a device for rationalizing exceptions?",
  "reading": [
    "Kant, Groundwork of the Metaphysics of Morals, Ak. 4:397–421, 429–440",
    "Critique of Practical Reason"
  ],
  "related": [
    "kant",
    "mill",
    "aristotle",
    "rawls"
  ],
  "quiz": [
    [
      "What makes an imperative categorical?",
      [
        "It depends on a desired goal",
        "It binds independently of contingent goals",
        "It concerns only laws of a country"
      ],
      1,
      "Categorical requirements are unconditional in this sense."
    ],
    [
      "What is a maxim?",
      [
        "A subjective principle of action",
        "A consequence calculation",
        "A legal punishment"
      ],
      0,
      "A maxim describes the agent's principle."
    ],
    [
      "Why is a false promise problematic under universalization?",
      [
        "Money is always immoral",
        "It undermines the practice it relies on",
        "Promises are physically impossible"
      ],
      1,
      "The universalized strategy defeats its own means."
    ],
    [
      "What does humanity prohibit?",
      [
        "Every mutually beneficial exchange",
        "All use of assistance",
        "Treating persons merely as means"
      ],
      2,
      "Respect for rational agency matters."
    ],
    [
      "What is Kantian autonomy?",
      [
        "Rational self-legislation",
        "Doing anything desired",
        "Obedience to every authority"
      ],
      0,
      "Autonomy is governance by rational moral principles."
    ]
  ]
},
{
  "id": "plato-tripartite-soul",
  "philosopherId": "plato",
  "name": "Plato",
  "era": "Ancient",
  "theme": "Ethics",
  "title": "The Tripartite Soul and Psychic Justice",
  "level": "Advanced",
  "minutes": 10,
  "summary": "The Republic asks whether justice is worth choosing even when injustice brings rewards and escapes punishment. Socrates develops an analogy between the well-ordered city and the well-ordered soul.",
  "sections": [
    [
      "Justice inside a person",
      "The Republic asks whether justice is worth choosing even when injustice brings rewards and escapes punishment. Socrates develops an analogy between the well-ordered city and the well-ordered soul. Rather than identify justice solely with compliance with external rules, he investigates the structure of the person who acts. A tyrant may appear powerful yet be internally enslaved to uncontrolled desires. To make this claim plausible, Plato needs an account of psychological conflict and an explanation of why a particular organization of motives constitutes a good life."
    ],
    [
      "The three parts",
      "Reason seeks understanding and deliberates about what is good for the whole person. Appetite encompasses bodily desires and other forms of acquisitive striving. Spirit, often called thumos, concerns anger, indignation, honor and the drive to defend what one takes to be right. These are not straightforward anatomical regions or modern neurological modules. They are explanatory aspects of motivation. Spirit can support reason against appetite, but it can also be shaped by social values into misplaced anger or ambition. Reason itself has characteristic desires, so the distinction is not simply thought on one side and emotion on the other."
    ],
    [
      "The argument from conflict",
      "Socrates invokes a principle according to which the same thing cannot do or undergo opposites at the same time, in the same respect and in relation to the same object. A thirsty person may want to drink while refusing a drink judged harmful. Plato treats this conflict as evidence for distinguishable motivational sources. The story of Leontius, who both wants to look at corpses and is angry at himself for wanting to do so, helps distinguish spirit from appetite. The argument requires the qualifications about time and respect: a person can want an object for one reason and oppose it for another without formal contradiction."
    ],
    [
      "Virtue and order",
      "Wisdom belongs to the rational part insofar as it knows what benefits the whole. Courage involves spirit preserving correct judgments about what should be feared. Moderation is an agreement about which part should govern. Justice consists in the parts performing their proper functions without usurping one another's roles. Rational government does not mean eliminating appetites. A well-ordered person satisfies appropriate desires under guidance directed toward the good of the whole. Plato thus presents injustice as a kind of internal disorder, analogous to disease, and justice as a condition of psychic health."
    ],
    [
      "Objections to the psychological argument",
      "A critic can explain conflict through multiple beliefs or desires within a unified mind without positing three distinct parts. Plato's examples establish differentiation more readily than they establish exactly three fundamental sources. Another concern is whether psychic harmony guarantees ordinary interpersonal justice. A disciplined wrongdoer might pursue a harmful project with apparent consistency. Plato's defender must explain why genuine reason grasps a good that cannot be reduced to efficient pursuit of selfish goals. The connection between psychological order and moral rightness is a substantive argument rather than a definition everyone must accept."
    ],
    [
      "Comparison and significance",
      "Aristotle also examines reason, desire and weakness of will, but develops an account of virtue through habituation and practical wisdom rather than simply adopting the Republic's tripartition. Later philosophical and psychological theories distinguish competing motivational systems, but resemblance does not establish that they descend directly from Plato or empirically confirm him. The tripartite soul offers an enduring framework for asking whether self-control is suppression, integration or rational government. Its political analogy is more controversial: a model of internal order does not automatically justify a rigid social hierarchy. The philosophical challenge is to explain how the organization of a person's desires connects with the obligations that person owes to others."
    ]
  ],
  "prompt": "Could a harmonious personality still be unjust toward other people?",
  "reading": [
    "Plato, Republic IV 436a–444e",
    "VIII–IX",
    "Aristotle, Nicomachean Ethics VII"
  ],
  "related": [
    "plato",
    "plato-gyges",
    "aristotle"
  ],
  "quiz": [
    [
      "What does spirit chiefly concern?",
      [
        "Mathematical proof",
        "Anger, honor and indignation",
        "Hunger alone"
      ],
      1,
      "Spirit is distinguished from appetite and reason."
    ],
    [
      "What qualification matters in the conflict principle?",
      [
        "Same time and respect",
        "Same country",
        "Same age"
      ],
      0,
      "Opposites must be appropriately qualified."
    ],
    [
      "What is psychic justice?",
      [
        "Elimination of appetite",
        "Each part performing its proper role",
        "Unlimited gratification"
      ],
      1,
      "Justice concerns ordered functioning."
    ],
    [
      "Which objection challenges the account?",
      [
        "People never experience conflict",
        "All desires are identical",
        "Harmony may not guarantee interpersonal justice"
      ],
      2,
      "The bridge from internal order to morality needs defense."
    ],
    [
      "Is tripartition a neurological discovery?",
      [
        "No",
        "Yes",
        "Only in rulers"
      ],
      0,
      "It is a philosophical model of motivation."
    ]
  ]
},
{
  "id": "rawls-distributive-fairness",
  "philosopherId": "rawls",
  "name": "John Rawls",
  "era": "Contemporary",
  "theme": "Politics",
  "title": "Justice, Liberty and Distributive Fairness",
  "level": "Advanced",
  "minutes": 10,
  "summary": "Rawls asks which principles should govern the major institutions of a society understood as a fair system of cooperation among free and equal citizens. The object of assessment is the basic structure: constitutional rules, economic institutions and the arrangements that shape opportunities across a lifetime.",
  "sections": [
    [
      "The basic structure",
      "Rawls asks which principles should govern the major institutions of a society understood as a fair system of cooperation among free and equal citizens. The object of assessment is the basic structure: constitutional rules, economic institutions and the arrangements that shape opportunities across a lifetime. This differs from asking how every isolated exchange ought to be conducted. People enter society with unequal natural abilities, family resources and social positions, none of which they chose in advance. Rawls does not argue that these differences must disappear; he argues that their institutional consequences require justification."
    ],
    [
      "The original position revisited",
      "The original position models fair agreement by depriving representatives of knowledge of their particular social status, talents and comprehensive commitments. They retain general knowledge needed to evaluate institutional arrangements and are concerned with primary goods, including liberties, opportunities and resources useful across diverse life plans. The construction is not a historical contract or an opinion poll. Its purpose is to represent constraints on acceptable reasoning about justice. The argument must still explain why the parties would select Rawls's particular principles rather than an alternative such as average utilitarianism."
    ],
    [
      "The priority structure",
      "The first principle secures an equal scheme of basic liberties compatible with the same liberties for others. The second requires fair equality of opportunity and permits social and economic inequalities only when they benefit the least advantaged to the greatest extent, subject to the other requirements. The principles have lexical priorities: basic liberties precede the second principle, and fair equality of opportunity precedes the difference principle. Higher income therefore does not by itself justify sacrificing basic political freedoms or accepting discriminatory access to positions. Rawls also emphasizes the fair value of political liberties, not merely their formal declaration."
    ],
    [
      "Applying the difference principle",
      "Imagine three feasible institutional systems, measured schematically in primary-goods prospects for two representative groups: A yields 30 and 30; B yields 45 and 90; C yields 40 and 150. If the other principles are equally satisfied and these measures adequately represent the relevant prospects, B is preferred because its least advantaged group fares best. This stylized example does not mean Rawls maximizes the income of the single poorest individual. His principle addresses institutional prospects of representative social positions and requires a richer measure than income alone. Nor is it simply a rule for deciding every personal transaction."
    ],
    [
      "Objections and competing theories",
      "Nozick's entitlement theory evaluates holdings by their history of just acquisition and transfer, challenging institutional patterns that restrict voluntary exchanges. Utilitarianism may allow losses for some people if total welfare increases; Rawls resists sacrificing basic liberties and treating separate persons as interchangeable containers of benefit. Critics also question whether primary goods adequately address disability, different needs or unpaid care. Capability theorists emphasize what people are actually able to do and be. These objections reveal that selecting a metric of advantage is itself a moral choice, not a neutral technical detail."
    ],
    [
      "Justice beyond the simplified example",
      "Rawls's later work addresses stability under reasonable pluralism: citizens may endorse incompatible religious or philosophical doctrines while sharing a political conception of justice. Political liberalism seeks an overlapping consensus rather than requiring everyone to accept one comprehensive worldview. This adds a question of legitimacy to distributive fairness. A society must be able to justify its coercive institutions to citizens regarded as equals. The strongest use of Rawls's theory is not a slogan about redistribution but a structured test of liberties, opportunity and economic arrangements. Its remaining difficulties concern how to specify fair opportunity, measure advantage, handle incentives and extend the framework to circumstances beyond its initial idealized assumptions."
    ]
  ],
  "prompt": "Would you accept an economic arrangement that increases the income of the least advantaged but makes political influence extremely unequal?",
  "reading": [
    "Rawls, A Theory of Justice §§11–17, 24–26, 46",
    "Justice as Fairness: A Restatement §§13–18",
    "Nozick, Anarchy, State, and Utopia chapter 7"
  ],
  "related": [
    "rawls",
    "nozick",
    "mill",
    "kant"
  ],
  "quiz": [
    [
      "What is the main object of Rawlsian justice?",
      [
        "Every isolated purchase",
        "The basic structure of society",
        "Private tastes"
      ],
      1,
      "The major institutions shape lifetime prospects."
    ],
    [
      "Which has first priority?",
      [
        "Total income",
        "Equal basic liberties",
        "The largest inheritance"
      ],
      1,
      "Basic liberties have priority over distributive gains."
    ],
    [
      "Which system wins in the stated example?",
      [
        "A",
        "C",
        "B"
      ],
      2,
      "B gives the least advantaged the highest prospects, assuming other conditions."
    ],
    [
      "What does Nozick emphasize?",
      [
        "Historical entitlement",
        "Maximizing total pleasure",
        "Eliminating all property"
      ],
      0,
      "Acquisition and transfer matter to his theory."
    ],
    [
      "What is overlapping consensus?",
      [
        "Agreement on every religion",
        "Shared political principles across reasonable doctrines",
        "A majority vote on truth"
      ],
      1,
      "Political agreement can coexist with comprehensive disagreement."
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
