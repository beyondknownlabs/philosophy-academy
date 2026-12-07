// Keep IDs stable. See the README for the lesson and quiz fields.
const ERAS = ['Ancient', 'Medieval', 'Early Modern', 'Enlightenment', 'Contemporary'];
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
