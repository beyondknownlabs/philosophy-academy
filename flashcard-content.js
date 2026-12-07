'use strict';

// IDs are lesson ID + ":builtin:" + the stable key below. Keep keys when editing wording.
const BUILTIN_FLASHCARDS = {
  plato: [
    ['cave', 'What changes when the prisoner leaves Plato’s cave?', 'The prisoner shifts from accepting appearances to investigating what makes them intelligible. Education reorients attention.'],
    ['equal-sticks', 'Why do apparently equal sticks raise a problem for Plato?', 'Their apparent equality varies, yet we can judge them against a stable standard. Plato appeals to the Form of Equality to explain that standard.'],
    ['form-example', 'How does the Form of Equality differ from two equal-looking objects?', 'The objects are particular and may fall short. The Form is the stable standard against which their equality is judged.'],
    ['participation', 'What does Aristotle’s participation objection ask a theory of Forms to explain?', 'It asks how particular things get their character from separate Forms and how those Forms help explain their existence and change.'],
    ['appearances', 'Why would more observations of the cave’s shadows leave the prisoners’ basic error intact?', 'More observations would still treat the shadows as the whole of reality. The error concerns what explains them.']
  ],
  aristotle: [
    ['flourishing', 'What is eudaimonia for Aristotle?', 'Flourishing is rational activity in accordance with virtue over a complete life. External circumstances can still affect it.'],
    ['mean', 'Why is courage’s mean between cowardice and rashness context-dependent?', 'The fitting response depends on the person, facts, and stakes. Courage cannot be calculated as a numerical midpoint.'],
    ['habituation', 'How do habituation and practical wisdom work together?', 'Practice develops dispositions. Practical wisdom judges how to act in the particular circumstances.'],
    ['function', 'What assumption can a critic challenge in Aristotle’s function argument?', 'The argument needs a bridge from a distinctively human activity, such as reasoning, to the claim that doing it well constitutes a good life.'],
    ['epicurus', 'How do Aristotle and Epicurus differ on the ultimate good?', 'Aristotle emphasizes excellent rational activity. Epicurus treats pleasure as the ultimate good and values prudence for securing it.']
  ],
  epicurus: [
    ['steady-pleasure', 'What stable conditions does Epicurus emphasize when explaining pleasure?', 'Freedom from bodily pain and freedom from mental disturbance.'],
    ['prudence', 'Why can Epicurean prudence recommend accepting a pain?', 'A temporary pain may prevent greater suffering or bring lasting tranquility. Choices are judged by their consequences over time.'],
    ['desires', 'How would Epicurus classify hunger, a taste for luxury, and limitless status-seeking?', 'Hunger is natural and necessary. Luxury can be natural without being necessary. Limitless status depends on beliefs we can question.'],
    ['friendship', 'What does friendship contribute to an Epicurean life?', 'It offers pleasure, mutual trust, and security, helping to support a tranquil life.'],
    ['death-premise', 'Which premise does the deprivation objection challenge in Epicurus’s death argument?', 'It challenges the claim that harm must be experienced. Death might deprive someone of future goods even if they never feel that loss.']
  ],
  descartes: [
    ['method', 'What is the purpose of methodical doubt in the Meditations?', 'Descartes temporarily suspends beliefs that can be doubted to find a foundation secure enough to survive radical doubt.'],
    ['dream-deceiver', 'How does the imagined deceiver extend the doubt introduced by dreams?', 'Dreams undermine confidence in particular perceptions. The deceiver extends doubt to apparently evident reasoning.'],
    ['cogito', 'Why can a deceiver fail to undermine “I am, I exist” while Descartes thinks it?', 'Deception requires someone to be deceived. Thinking guarantees the thinker’s existence at the time of the thought.'],
    ['separability', 'What additional step takes Descartes from distinct ideas of mind and body to their separability?', 'He needs clear and distinct understanding to warrant the claim that mind and body can exist apart. The cogito alone does not establish this.'],
    ['elisabeth', 'What causal difficulty does Princess Elisabeth raise for Cartesian dualism?', 'She asks how a mind lacking extension could cause movement in a physical body.']
  ],
  spinoza: [
    ['one-substance', 'How do finite individuals exist on Spinoza’s account of substance?', 'They are modes, or ways in which the one infinite substance, God or Nature, is expressed.'],
    ['attributes', 'What is the relationship between thought and extension in Spinoza’s system?', 'They are attributes under which humans understand the same reality. The orders of ideas and things express one order.'],
    ['mind-body', 'How does Spinoza characterize the human mind in Ethics II?', 'It is the idea of a human body. This links mind and body within a single underlying reality.'],
    ['action-passion', 'Why can understanding causes make us more active for Spinoza?', 'Adequate understanding lets more of what we do follow from our own nature. Partial understanding leaves us more subject to external forces.'],
    ['cartesian-contrast', 'How does Spinoza’s account change the mind–body problem posed by Descartes?', 'Instead of explaining interaction between two substances, Spinoza has to explain how thought and extension express one substance.']
  ],
  leibniz: [
    ['truth-kinds', 'How are necessary and contingent truths distinguished by Leibniz?', 'Denying a necessary truth involves contradiction. The opposite of a contingent truth can be conceived without contradiction.'],
    ['sufficient-reason', 'What does sufficient reason demand for a contingent fact?', 'There is a reason why it obtains rather than some alternative, even if that reason is unknown to us.'],
    ['monads', 'What are monads, and why is their coordination a problem?', 'Monads are simple substances with changing perspectives. Their changes correspond even though they do not directly cause changes in one another.'],
    ['harmony', 'What does Leibniz’s pre-established harmony explain?', 'It explains agreement among independent sequences of changes, like clocks already set to agree.'],
    ['whole-series', 'Why does Leibniz look for a reason beyond the series of contingent states?', 'Explaining each state by an earlier one leaves the existence of the whole series open. A critic can deny that the whole needs a further explanation.']
  ],
  kant: [
    ['transcendental', 'What question is distinctive of Kant’s inquiry into experience?', 'It asks what conditions a subject must supply for experience of objects to be possible.'],
    ['forms-categories', 'How do forms of intuition differ from categories in Kant’s account?', 'Space and time are forms in which things are given. Categories such as causality help organize what is given into objective experience.'],
    ['synthetic-apriori', 'What makes a judgment synthetic a priori for Kant?', 'It adds content beyond unpacking a concept and can be justified independently of particular experiences.'],
    ['objective-order', 'What distinguishes an objective succession from a mere sequence of perceptions in the Second Analogy?', 'An objective succession requires a rule that connects the earlier and later events.'],
    ['limit', 'What limit does Kant place on theoretical knowledge, and what problem does that limit raise?', 'Knowledge concerns objects as they can appear under our conditions of cognition. It is unclear how to describe the boundary without going beyond it.']
  ],
  wittgenstein: [
    ['use', 'What does a language game show about the meaning of words?', 'Words function within learned activities, such as issuing commands or making jokes. Understanding involves knowing how to use them there.'],
    ['family', 'How can family resemblance unite the things called games?', 'Overlapping similarities link the cases even if there is no feature shared by every case.'],
    ['interpretation', 'Why can interpretation alone fail to fix how a rule should be applied?', 'An interpretation can itself need another interpretation. Learned practices and standards supply a way to judge applications.'],
    ['correctness', 'What distinction is required for genuine rule-following?', 'There must be a difference between applying the rule correctly and merely thinking one has done so.'],
    ['sensation', 'Why are exclusively private sensations problematic as the sole standard for a word?', 'The speaker needs a way to distinguish correct use from seeming correct. Access to a sensation alone does not provide that distinction.']
  ],
  quine: [
    ['analyticity', 'Why is an appeal to synonymy insufficient to explain analyticity for Quine?', 'Synonymy itself needs clarification, so invoking it risks explaining one problematic notion with another.'],
    ['reductionism', 'What reductionist assumption does Quine’s holism challenge?', 'It challenges the idea that each meaningful statement has its own individual basis in immediate experience.'],
    ['test-network', 'What can a failed astronomical prediction tell us on a holistic view?', 'It bears on the theory and auxiliary assumptions together. It does not identify which individual belief must change.'],
    ['centrality', 'Why do central commitments tend to resist revision in the web of belief?', 'Changing them has wider consequences for other beliefs. Their resistance reflects the cost of revision.'],
    ['meaning-reply', 'How might a defender of a sharp analytic distinction reply to Quine?', 'They could argue that some truths have a special meaning-based status that differences in willingness to revise do not explain.']
  ],
  chalmers: [
    ['hard-easy', 'How does the hard problem differ from the “easy” problems of consciousness?', 'The easy problems concern functions such as discrimination and report. The hard problem asks why any of that processing is experienced.'],
    ['easy-sense', 'What does Chalmers mean by calling a problem such as color discrimination “easy”?', 'Standard functional and mechanistic methods apply to it. The term does not imply the research is straightforward.'],
    ['zombie', 'What must a philosophical zombie share with a conscious person, and what must it lack?', 'It shares all physical facts and functions of the conscious person but has no experience.'],
    ['possibility', 'Why would a metaphysically possible zombie challenge reductive physicalism?', 'Physical duplication would fail to guarantee phenomenal duplication. The physical facts would not necessitate experience.'],
    ['critic', 'How might a physicalist challenge the inference from conceivability to possibility?', 'A description that seems coherent may conceal a necessary identity or entailment we have not recognized.']
  ],
  rawls: [
    ['veil', 'What information does the veil of ignorance remove, and what does it retain?', 'It excludes particular facts about the parties, such as class and talents, while retaining general facts about society.'],
    ['basic-structure', 'What are the parties choosing in Rawls’s original position?', 'They choose principles for the basic structure of society under fair conditions, without bargaining from existing privilege.'],
    ['priority', 'In what order do Rawls’s principles constrain institutions?', 'Equal basic liberties come first, followed by fair equality of opportunity, followed by the difference principle.'],
    ['inequality', 'When can an inequality satisfy the difference principle?', 'It must benefit the least advantaged, subject to the prior requirements of liberty and fair opportunity. Equal outcomes are not required.'],
    ['nozick', 'What does Nozick’s objection shift attention toward?', 'He asks whether holdings came from just acquisition and voluntary transfer, rather than whether the resulting distribution fits a desired pattern.']
  ],
  hobbes: [
    ['structural-insecurity', 'Why can peaceful people distrust one another in Hobbes’s state of nature?', 'Without common enforcement, people cannot rely on others to cooperate. Insecurity and competition make defensive behavior reasonable.'],
    ['covenants', 'Why is making a covenant insufficient to secure cooperation?', 'A promise can be unreliable without a power that enforces covenants.'],
    ['authorization', 'Why do people authorize a sovereign on Hobbes’s account?', 'A common power can enforce agreements and supply the security needed for peace.'],
    ['self-preservation', 'What right limits a person’s submission to sovereign authority?', 'A person retains the right to resist an immediate threat to their own life.'],
    ['locke-rawls', 'How do Locke and Rawls redirect the political question posed by Hobbes?', 'Locke emphasizes limited authority and rights. Rawls asks about fair institutions beyond the minimum conditions for peace.']
  ],
  mill: [
    ['criterion', 'What makes conduct right on Mill’s utilitarian principle?', 'Conduct is right insofar as it tends to promote happiness, understood as pleasure and absence of pain. Everyone’s welfare counts impartially.'],
    ['quality', 'How does Mill assess differences in the quality of pleasures?', 'He appeals to people acquainted with both kinds. The value of intellectual and moral pleasures is not exhausted by intensity or quantity.'],
    ['impartiality', 'What does utilitarian impartiality require when a choice affects several people?', 'The evaluation must consider everyone’s welfare, regardless of whose happiness or suffering it is.'],
    ['rights', 'Why does the possibility of sacrificing an individual pose a problem for utilitarianism?', 'An aggregate calculation can favor a large benefit at someone’s expense. Mill appeals to the role of justice and rights in security and general welfare.'],
    ['rawls', 'What aspect of utilitarian reasoning does Rawls challenge in this lesson?', 'He questions whether gains to some people can simply be aggregated to justify losses imposed on others.']
  ],
  hume: [
    ['impressions-ideas', 'How does Hume distinguish impressions from ideas?', 'Impressions are lively experiences. Ideas are generally less vivid and depend on experience.'],
    ['no-contradiction', 'Why can predictions about fire fail without contradicting reason?', 'Past observations do not make their opposite logically impossible. The expectation that fire will burn rests on observed regularity.'],
    ['circularity', 'Why is justifying induction by its previous success circular?', 'The defense assumes that past regularity and success are reliable guides to the future, which is precisely what is at issue.'],
    ['custom', 'What does custom explain about causal belief?', 'Repeated experience produces expectations by habit even without a deductive justification of the inference.'],
    ['comparisons', 'How do Popper and Kant take up problems raised by Hume?', 'Popper shifts attention to criticizing conjectures. Kant asks what makes experience of objective causal sequences possible.']
  ],
  kierkegaard: [
    ['three-ways', 'What do the aesthetic, ethical, and religious ways of living represent?', 'They are contrasting perspectives organized around immediacy, commitment, and religious existence. They need not form a compulsory sequence.'],
    ['anxiety', 'Why does freedom give rise to anxiety in the lesson’s account?', 'Freedom brings possibilities into view and makes a person responsible for how they respond to them.'],
    ['faith', 'In what respect does faith exceed objective demonstration?', 'Faith requires personally appropriating a commitment. Demonstrating a proposition alone does not do that.'],
    ['abraham', 'What tension does Abraham’s story bring out?', 'It places religious devotion in tension with ethical requirements that claim universal authority.'],
    ['comparison', 'How does Sartre differ from Kierkegaard on existential commitment?', 'Both emphasize choice and commitment. Sartre rejects the divine foundation that matters to Kierkegaard’s religious perspective.']
  ],
  nozick: [
    ['machine', 'What does Nozick try to reveal by asking whether we would enter the experience machine?', 'Reluctance suggests that actually acting, becoming a certain person, and engaging with reality may matter independently of how life feels.'],
    ['status-quo', 'How might status quo bias weaken the experience-machine argument?', 'People might refuse the machine simply because they prefer their familiar situation. Their choice would then give weaker evidence against hedonism.'],
    ['entitlement', 'What three elements make holdings just in Nozick’s entitlement theory?', 'Just acquisition, voluntary transfer, and rectification of previous injustice.'],
    ['pattern', 'Why might preserving a distributional pattern interfere with liberty for Nozick?', 'Voluntary exchanges can disrupt the pattern. Continuously restoring it can require intervening in those exchanges.'],
    ['rawls', 'What concern does Rawls raise about focusing only on historical entitlement?', 'Voluntary exchanges occur within background institutions shaped by unequal prospects and arbitrarily distributed talents, which also require justification.']
  ],
  berkeley: [
    ['objects', 'What are ordinary sensible objects according to Berkeley?', 'They are orderly collections of perceived ideas, such as colors, shapes, and textures.'],
    ['spirits', 'How does Berkeley distinguish spirits from ideas?', 'Ideas are perceived contents. Spirits are active perceivers. Rejecting mind-independent matter does not remove spirits.'],
    ['persistence', 'Why do objects persist when a particular person stops perceiving them?', 'Berkeley appeals to God and the stable order of experience to account for their continuity.'],
    ['locke', 'How does Berkeley’s ontology differ from Locke’s in this lesson?', 'Locke posits a material substratum and distinguishes qualities. Berkeley regards perceived qualities as sufficient without a substratum independent of perception.'],
    ['shared-world', 'What explanatory burden remains for Berkeley after rejecting underlying matter?', 'He must explain why different perceivers encounter regular, shared objects and what justifies the theological account of that regularity.']
  ],
  aquinas: [
    ['first-way', 'How does the First Way explain change?', 'Change actualizes a potential. An actualizer already possessing the relevant actuality accounts for the transition.'],
    ['second-way', 'What does the Second Way investigate, and why is it distinct from a story about the earliest event?', 'It investigates efficient causal dependence. An essentially ordered causal series concerns how causes depend on one another.'],
    ['other-ways', 'Which features of reality provide starting points for the Third, Fourth, and Fifth Ways?', 'Contingency and necessity, gradations of perfection, and the directed activity of natural things, respectively.'],
    ['objections', 'What two transitions in the Five Ways invite further argument?', 'Why an infinite essentially ordered series is impossible, and why the explanatory terminus has the attributes of classical theism.'],
    ['leibniz', 'How does Leibniz’s related argument differ from Aquinas’s First Way?', 'Leibniz seeks sufficient reason for contingent reality. The First Way begins with the actualization of potential in change.']
  ],
  epictetus: [
    ['control', 'What is up to us in Epictetus’s practical distinction?', 'Our judgments, impulses, and choices are up to us in a sense that reputation, wealth, and bodily circumstances are not.'],
    ['assent', 'What does withholding assent from an impression allow us to do?', 'It lets us examine the impression’s judgment before endorsing it and choose a reasoned response.'],
    ['injustice', 'How can Stoic discipline support action in the face of injustice?', 'It directs effort toward reasoned and virtuous choices while recognizing that outcomes are partly outside our control.'],
    ['external', 'How can external conditions matter in Stoic practice if virtue constitutes the good?', 'They still affect the opportunities and circumstances within which a person exercises virtue.'],
    ['aristotle', 'How does Aristotle’s view of flourishing differ from the Stoic account of the good?', 'Aristotle gives external goods a larger role in flourishing. Epictetus emphasizes virtue in what we judge and choose.']
  ],
  popper: [
    ['demarcation', 'What is falsifiability supposed to distinguish?', 'It distinguishes empirical scientific theories by whether they rule out some possible observations. It is a proposal about science’s boundaries.'],
    ['asymmetry', 'Why is a universal claim easier to refute logically than to verify conclusively?', 'A genuine counterexample conflicts with a universal claim. Any finite set of confirming cases leaves other cases open.'],
    ['corroboration', 'What does surviving a severe test establish on Popper’s account?', 'It corroborates the conjecture so far by exposing it to possible failure. Its truth remains open to criticism.'],
    ['auxiliaries', 'Why must scientists judge more than the main theory when a prediction fails?', 'A prediction also depends on auxiliary assumptions and on what counts as an accepted observation. The failure may concern one of those.'],
    ['criticism', 'What practice makes a test genuinely critical in Popper’s approach?', 'Propose a test that the conjecture could fail and take that possibility seriously instead of treating every outcome as confirmation.']
  ],
  sartre: [
    ['existence', 'What does Sartre mean by saying that existence precedes essence?', 'Humans exist before defining themselves. Projects and actions help determine who they become.'],
    ['facticity', 'How can facticity constrain freedom without extinguishing it?', 'Past circumstances and present conditions limit available possibilities while leaving room for how a person takes them up.'],
    ['bad-faith-role', 'How can treating a social role as a fixed identity express bad faith?', 'It treats current facts as exhaustive of what one can be and evades the possibilities of transcendence.'],
    ['bad-faith-choice', 'Why is pretending to have no constraints another form of bad faith?', 'It denies facticity. Bad faith can evade either our real constraints or our capacity to act within them.'],
    ['responsibility', 'What challenges a simple appeal to choice when assessing responsibility?', 'Coercion, social structures, and psychological limitations can narrow the choices a person actually faces.']
  ],
  locke: [
    ['person-human', 'How does Locke distinguish a person from a human organism?', 'A person is a thinking being able to regard itself as itself across times and places. A human organism is a living animal.'],
    ['reach', 'How far does personal identity extend on Locke’s account?', 'It extends as far as consciousness reaches back to earlier actions and experiences.'],
    ['prince-cobbler', 'What is the prince and cobbler thought experiment designed to separate?', 'It separates bodily continuity from continuity of consciousness by imagining the prince’s consciousness in the cobbler’s body.'],
    ['reid', 'Why does Reid’s brave officer object to defining identity by direct memory?', 'Direct memory can fail to link two stages even when each is linked to an intermediate one. Identity is transitive, but direct memory is not.'],
    ['butler', 'Why does Butler think memory cannot explain personal identity?', 'Remembering doing something already presupposes that it was your experience. The criterion risks assuming the identity it is meant to explain.']
  ],
  avicenna: [
    ['essence', 'What does the example of a horse show about essence and existence?', 'Knowing what a horse is leaves open whether any horses exist. Essence and actual existence therefore answer different questions.'],
    ['necessary', 'How does the Necessary Existent differ from possible beings?', 'Possible beings depend on causes to exist. The Necessary Existent does not depend on another.'],
    ['setup', 'Why does Avicenna remove sensory contact in the Floating Man thought experiment?', 'He isolates the question of whether a person could affirm their own existence without awareness supplied by bodily sensation.'],
    ['affirmation', 'What does the floating person affirm, and what is left unconfirmed through sensation?', 'They affirm their own existence even though the thought experiment gives them no sensory awareness of their body.'],
    ['epistemic', 'What extra inference is needed to derive a separable soul from the Floating Man?', 'Self-awareness without bodily awareness establishes at most a distinction in what is known. Separability requires a further argument about what can exist apart.']
  ],
  kuhn: [
    ['paradigm', 'What resources does a paradigm give researchers?', 'It supplies exemplary solutions, shared concepts, instruments, and standards for solving puzzles.'],
    ['normal', 'What makes normal science productive on Kuhn’s account?', 'Shared framework commitments let scientists pursue detailed puzzles without reopening the foundations in every investigation.'],
    ['crisis', 'How can anomalies contribute to a scientific revolution?', 'Persistent anomalies can produce a crisis. A viable competing framework may then reorganize the field’s problems and standards.'],
    ['incommensurability', 'What does incommensurability mean in Kuhn’s account?', 'Rival paradigms differ in concepts and standards, which complicates comparison. It does not make all comparisons impossible.'],
    ['popper', 'How does Kuhn’s account of normal science contrast with Popper’s emphasis?', 'Kuhn explains the historical productivity of sustained work within a paradigm. Popper emphasizes criticism and severe testing of conjectures.']
  ],
  arendt: [
    ['banality', 'What does “banality” describe in Arendt’s account?', 'It describes apparent thoughtlessness and reliance on bureaucratic clichés in a perpetrator of horrific crimes.'],
    ['responsibility', 'Why does bureaucratic routine leave responsibility intact?', 'An institutional role can obscure what someone is doing without excusing the person’s own participation or judgment.'],
    ['corrupt-norms', 'Why does independent judgment matter when institutional norms are corrupt?', 'Obeying established rules can then sustain wrongdoing. People need the capacity to assess conduct for themselves.'],
    ['history', 'What historical claim have critics challenged in Arendt’s portrait?', 'Critics have challenged how far the perpetrator was thoughtless or bureaucratic rather than actively ideologically committed.'],
    ['surviving-question', 'What philosophical question remains if Arendt’s historical portrait is disputed?', 'How do bureaucratic practices obscure agency, and what responsibilities remain for people acting within them?']
  ],
  ockham: [
    ['problem', 'What problem about universals arises from calling many individuals “human”?', 'One must explain what allows a common term to apply across many individuals, and whether that requires a shared universal outside the mind.'],
    ['signification', 'How does Ockham explain the generality of a concept?', 'A universal concept can signify many individuals. Only individuals exist outside the mind on this account.'],
    ['razor', 'When does Ockham’s principle of parsimony tell us to reject a posit?', 'When an explanation can do its work without the posited entity. Simplicity alone does not prove a theory true.'],
    ['plato', 'What does Plato’s realist account posit that Ockham’s view dispenses with?', 'Plato appeals to Forms as stable intelligible standards. Ockham explains generality through concepts signifying individuals.'],
    ['wittgenstein', 'How does family resemblance raise a different question from nominalism?', 'It concerns how concepts apply through overlapping similarities. Ockham’s problem asks what entities a theory of generality needs.']
  ],
  gettier: [
    ['analysis', 'What three conditions does the traditional analysis of knowledge propose?', 'The proposition must be true, the person must believe it, and the belief must be justified.'],
    ['sufficiency', 'Which part of the traditional analysis do Gettier cases challenge?', 'They challenge the claim that the three conditions are jointly sufficient for knowledge.'],
    ['false-lemma', 'How can a justified but false premise produce a Gettier case?', 'An agent infers a true conclusion from such a premise. The evidence supports the inference, but the conclusion is true by luck.'],
    ['luck', 'Why does accidental truth create a problem even when someone reasons responsibly?', 'Responsible reasoning can give justification while the truth depends on circumstances unrelated to the reason for believing it.'],
    ['responses', 'What is a no-false-lemmas response trying to fix, and what is its status?', 'It tries to block cases where justification depends on a false premise. Other accounts attempt to exclude luck through causation, safety, or reliability.']
  ],
  montaigne: [
    ['custom', 'Why does Montaigne compare conflicting customs?', 'The comparisons reveal that habit influences what people take to be natural, obvious, or certain.'],
    ['opposing-reasons', 'How does Montaigne put Pyrrhonian skepticism to work?', 'He sets opposing arguments alongside each other to expose the limits of reason and encourage intellectual humility.'],
    ['examined-life', 'How can skepticism coexist with ordinary life in Montaigne’s approach?', 'One can act while recognizing fallibility and resisting premature certainty. Skeptical reflection need not require withdrawal.'],
    ['descartes', 'How do Montaigne and Descartes use doubt for different ends?', 'Descartes searches for an indubitable foundation. Montaigne explores uncertainty without forcing it into a fixed system.'],
    ['action', 'What difficulty arises when skepticism is used to guide action?', 'If judgments remain uncertain, a skeptic must explain how to choose and act without treating the preferred grounds as conclusive.']
  ],
  anscombe: [
    ['description', 'How can one event be intentional under one description and unintentional under another?', 'The agent may know and intend that they are pumping water without aiming at, or knowing about, its effect of poisoning the inhabitants.'],
    ['knowledge', 'Why does an account of intentional action have to consider the agent’s practical knowledge?', 'It matters how the agent understands what they are doing rather than merely how an observer describes the movement.'],
    ['why', 'What does Anscombe’s distinctive use of “Why?” reveal?', 'It elicits the reasons for which the agent acts, illuminating the action as intentional under a description.'],
    ['reasons', 'How can a reason explain action without being a prediction?', 'It makes intelligible what the agent takes themselves to be doing and why, instead of merely forecasting a bodily movement.'],
    ['obligation', 'What change in moral philosophy does Anscombe call for?', 'She challenges law-like obligation language detached from its historical framework and calls for greater attention to virtue and the philosophy of psychology.']
  ],
  'moral-luck': [
    ['control', 'What does the control principle say about moral assessment?', 'People should be morally assessed only for what is under their control.'],
    ['drivers', 'Which kind of moral luck is illustrated by equally negligent drivers when only one injures someone?', 'Resultant luck. The outcome differs even though both took the same kind of risk.'],
    ['circumstances-character', 'How does circumstantial luck differ from constitutive luck?', 'Circumstantial luck concerns situations one faces. Constitutive luck concerns the dispositions and character one brings to them.'],
    ['causal', 'What does causal luck concern?', 'It concerns antecedent causes of an action that are outside the agent’s control.'],
    ['responses', 'How could a distinction between blameworthiness and liability respond to the drivers case?', 'Both drivers may be equally blameworthy for negligence while the driver who injured someone has different responsibilities for the actual harm.']
  ],
  'ship-of-theseus': [
    ['replacement', 'Why is gradual replacement a challenge to a material account of a ship’s identity?', 'The ship appears to persist through ordinary repairs even after none of its original material remains.'],
    ['reassembly', 'What new problem arises if the discarded planks are reassembled?', 'The continuously maintained ship and the original-plank ship have competing claims to be the original.'],
    ['branching', 'Why can’t both resulting ships be numerically identical with the original?', 'Identity is transitive. If both were identical with the original, they would be identical with each other despite being distinct ships.'],
    ['criteria', 'How do material and spatiotemporal continuity favor different answers?', 'Material continuity favors the ship rebuilt from the old parts. Spatiotemporal continuity favors the continuously maintained ship.'],
    ['people', 'How does the ship puzzle illuminate personal identity?', 'Competing kinds of continuity can point to different successors. The analogy helps separate criteria without settling which criteria apply to persons.']
  ],
  boethius: [
    ['puzzle', 'Why does infallible divine knowledge appear to threaten freedom?', 'If God knows that an action occurs, it cannot fail to occur while the knowledge is true. The puzzle is whether that makes the action necessary.'],
    ['eternity', 'How does Boethian eternity differ from an indefinitely long life?', 'An endless life still passes through times in succession. In eternity all times are apprehended in an eternal present.'],
    ['prediction', 'Why is God’s knowledge not prediction on Boethius’s account?', 'God apprehends the action timelessly. God is not positioned at an earlier moment and forecasting a later one.'],
    ['walking', 'What does the example of seeing someone walk show about necessity?', 'Given true observation, the person must be walking. The walking itself can remain contingent.'],
    ['remaining-problem', 'What can a critic still ask after the move from prediction to timeless knowledge?', 'Whether the infallibility of that knowledge, even if timeless, is compatible with the freedom at issue.']
  ],
  husserl: [
    ['intentionality', 'What is intentionality in Husserl’s phenomenology?', 'It is the directedness of consciousness toward something, such as a perceived, imagined, or remembered object.'],
    ['natural-attitude', 'What characterizes the natural attitude?', 'In ordinary life we take the existence of the world for granted while acting and perceiving within it.'],
    ['epoche', 'What is bracketed in the epoché, and for what purpose?', 'Ordinary commitments about existence are suspended so the structures of experience can be examined. This does not assert that the world is unreal.'],
    ['melody', 'How does temporal consciousness make hearing a melody possible?', 'Retention keeps the just-past notes present to experience and anticipation opens onto what follows. The notes can then form a unified melody.'],
    ['objection', 'What limits might reflective description encounter as a method?', 'It may be difficult to generalize from reflection to universal structures or to account for embodied and social dimensions of experience.']
  ],
  schopenhauer: [
    ['representation', 'What does Schopenhauer’s account of the world as representation take from Kant?', 'It treats the experienced world as conditioned by the subject.'],
    ['will', 'Why does Schopenhauer’s Will extend beyond conscious decisions?', 'Will names the inner nature of reality in his philosophy. Individual acts of conscious choice do not exhaust the underlying striving.'],
    ['cycle', 'Why does satisfying a desire rarely end striving on this account?', 'Relief is temporary. Desire can return in another form, or satisfaction can give way to boredom.'],
    ['release', 'Which practices offer different kinds of release from striving?', 'Aesthetic contemplation, compassion, and ascetic denial offer different ways to loosen its hold.'],
    ['objection', 'How can accounts of flourishing challenge Schopenhauer’s interpretation of striving?', 'They can emphasize worthwhile activities and relationships or creative desires. These suggest that striving can contribute to a good life.']
  ],
  'plato-gyges': [
    ['experiment', 'What element of ordinary justice does the Ring of Gyges remove from the thought experiment?', 'Invisibility removes the usual prospect of detection and punishment, isolating the question of why justice matters in itself.'],
    ['glaucon', 'Why does Glaucon think people may practice justice unwillingly?', 'They may accept reciprocal restraint because they fear suffering injustice, while preferring to act unjustly when they can do so with impunity.'],
    ['soul', 'How does Socrates explain why an undetected injustice can still harm its agent?', 'Injustice disorders the relationship among reason, spirit, and appetite. Outward rewards do not remove that damage.'],
    ['internal-good', 'What premise must Socrates defend to answer Glaucon convincingly?', 'He must show that psychic harmony is an intrinsic good sufficient to make justice worth choosing even without external rewards.'],
    ['hobbes-rawls', 'How do Hobbes and Rawls shift the problem from psychic order?', 'Hobbes emphasizes enforceable cooperation. Rawls examines principles for fair institutions.']
  ],
  'mill-harm-principle': [
    ['coercion', 'When is coercion against a competent adult justified by Mill’s harm principle?', 'It can be justified to prevent harm to others. The adult’s own good or others’ disapproval is insufficient on its own.'],
    ['persuasion', 'What can people do about another adult’s unwise choice if coercion is unwarranted?', 'They may criticize, advise, or try to persuade the person. The principle’s restriction is on coercion.'],
    ['discussion', 'What is lost by suppressing even an opinion that turns out to be false?', 'Open disagreement can help people understand why a true belief is justified, so it remains understood rather than merely repeated.'],
    ['experiments', 'What value does Mill see in experiments in living?', 'Trying different ways of living can develop individuality and reveal possibilities that benefit society.'],
    ['boundary', 'Why does the harm principle fail to settle every proposed restriction by itself?', 'Actions often have indirect effects. We still have to judge which effects are harms and which restrictions would be proportionate.']
  ],
  'epicurus-death-deprivation': [
    ['scope', 'Why distinguish dying from being dead in Epicurus’s argument?', 'Dying can be painful. The argument concerns the state of being dead, in which a person no longer has sensations.'],
    ['premises', 'What two claims lead Epicurus to conclude that being dead cannot harm the deceased?', 'Good and bad for a person depend on sensation, and death eliminates sensation. The first premise carries the main philosophical burden.'],
    ['counterfactual', 'What does Nagel’s deprivation account compare when judging a death harmful?', 'It compares the actual life with a relevant possible longer life. The loss is the difference in goods, rather than an unpleasant state after death.'],
    ['timing', 'Why is the timing of a deprivation harm difficult to specify?', 'Before death the person still exists and has not yet lost the rest of life. Afterward there is no subject to experience a harm.'],
    ['symmetry', 'How can a deprivation theorist respond to Lucretius’s symmetry between pre-birth and post-death nonexistence?', 'An earlier birth might have involved a different person, whereas a longer life can preserve the existing person’s identity. Future opportunities also matter asymmetrically to us.']
  ],
  'wittgenstein-private-language': [
    ['technical-privacy', 'What distinguishes a private language in Wittgenstein’s technical sense from a secret code?', 'A code could in principle be learned and checked by others. The proposed private terms could only be checked by their sole speaker, even in principle.'],
    ['diary', 'Why does remembering the original sensation in the S diary fail to settle its correct use?', 'A present impression of remembering gives no independent standard if whatever seems right is automatically counted as right.'],
    ['solitude', 'Why does Wittgenstein’s challenge leave room for a solitary mathematician?', 'A person alone can apply standards learned through a practice. Correctness can differ from that person’s immediate conviction.'],
    ['beetle', 'What does the beetle-in-a-box example ask us to reconsider about sensation words?', 'It asks whether the inaccessible object fixes the word’s meaning. Shared practices of using the word can remain stable despite differences in what people feel.'],
    ['inner-reliability', 'What must a defender of reliable inner recognition explain?', 'They must explain how a mistaken recognition is possible and what would distinguish it from a correct one beyond how it seems.']
  ],
  'quine-underdetermination': [
    ['conjunction', 'If H and A together imply O, what does observing not-O logically establish?', 'H and A cannot both be true. That inference leaves open whether the hypothesis or an auxiliary assumption failed.'],
    ['scopes', 'How does Quine broaden the challenge developed by Duhem?', 'Duhem develops it in the context of physical experiments. Quine applies interconnected testing to a broader network of beliefs.'],
    ['two-kinds', 'How do holist and contrastive underdetermination differ?', 'Holist underdetermination concerns which part of a tested conjunction to revise. Contrastive underdetermination concerns rival theories that can fit the same evidence.'],
    ['temporary', 'Why does present agreement with the same evidence fail to establish equivalence in principle?', 'Later tests could discriminate between the theories. Temporary underspecification is weaker than permanent empirical equivalence.'],
    ['rational-revision', 'How can evidence constrain revisions even when it does not determine them deductively?', 'Independent tests of auxiliaries, new predictions, coherence, and explanatory scope can give stronger reasons to favor one revision over another.']
  ],
  'leibniz-brute-facts': [
    ['eternal-world', 'Why would an eternal universe still call for sufficient reason on Leibniz’s view?', 'Explaining earlier and later events inside the universe leaves open why that universe or arrangement exists at all.'],
    ['necessary-ground', 'What leads Leibniz from contingent reality to a necessary ground?', 'He treats the world’s existence as contingent and invokes sufficient reason. A complete explanation cannot rest solely on another unexplained contingent fact.'],
    ['incline-necessitate', 'What distinction helps Leibniz defend contingency when choices have reasons?', 'A reason may incline a choice without making its alternative contradictory. A uniquely determined best choice puts pressure on this distinction.'],
    ['method-metaphysics', 'How does seeking explanations as a method differ from accepting the principle of sufficient reason?', 'Seeking reasons can be fruitful without proving that every contingent fact really has one. The unrestricted principle makes the stronger claim about reality.'],
    ['stopping-points', 'What different costs face brute-fact and necessary-ground views?', 'Brute facts leave an ultimate stopping point unexplained. A necessary-ground view must show that the proposed ground really is necessary and explains contingency.']
  ],
  'chalmers-mary-zombies': [
    ['mary-premise', 'What must Mary gain on seeing red for the knowledge argument to challenge physicalism?', 'She must learn a previously unknown factual truth despite already knowing all physical facts. Gaining a skill or a new way of knowing would not establish that result.'],
    ['ability-concept', 'How do the ability and phenomenal-concept replies to Mary differ?', 'The ability reply emphasizes capacities such as recognizing red. The phenomenal-concept reply allows a new experiential way of knowing a fact that may still be physical.'],
    ['zombie-inferences', 'What are the two main inferences in the zombie argument against physicalism?', 'The argument moves from ideal conceivability to metaphysical possibility, then from possible physical duplication without experience to the failure of physical necessitation.'],
    ['different-targets', 'How do Mary and the zombie thought experiments probe different issues?', 'Mary probes what someone can know from all the physical facts. Zombies probe whether those facts metaphysically require experience.'],
    ['alternatives', 'How do property dualism and panpsychism address the explanatory gap differently?', 'Property dualism can posit distinct phenomenal properties with psychophysical laws. Panpsychism puts experiential aspects at a fundamental level and faces a combination problem.']
  ],
  'descartes-cartesian-circle': [
    ['circle', 'What apparent dependence constitutes the Cartesian Circle?', 'Descartes relies on clear and distinct reasoning to establish a non-deceiving God, then appeals to God to guarantee that reasoning’s general reliability.'],
    ['epistemic', 'Why can a formally valid argument still fail as a response to radical doubt?', 'A doubter needs justification for its premises and method. Validity does not help if their warrant depends on the conclusion already being established.'],
    ['moment-memory', 'How does the distinction between present insight and remembered proof respond to the circle?', 'Present clear and distinct insight may warrant itself, while the general trustworthiness of remembered conclusions requires the divine guarantee.'],
    ['memory-objection', 'Why does a complex proof make the distinction between present insight and memory difficult?', 'The reasoner may need to remember earlier steps to complete the proof of God, precisely where the proposed reply can least afford to rely on memory.'],
    ['indubitability', 'Why distinguish being unable to doubt a judgment from being entitled to it?', 'Psychological certainty is a fact about the believer’s state. It alone does not establish objective epistemic warrant or truth.']
  ],
  'spinoza-necessity-agency': [
    ['strict-freedom', 'What is freedom in the strict sense for Spinoza?', 'A thing exists and acts from the necessity of its own nature. Finite humans depend on external causes and can become freer by degree.'],
    ['stone', 'What does the thought experiment of a conscious moving stone illustrate?', 'Awareness of motion or desire can coexist with ignorance of its causes, creating a misleading impression of independence.'],
    ['fatalism', 'Why does causal necessity not make deliberation pointless for Spinoza?', 'Deliberation belongs to the causal order and can affect what happens. Fatalism would make the outcome hold regardless of our efforts.'],
    ['adequate-cause', 'When is an affect part of action rather than passion in Spinoza’s terms?', 'We act insofar as we are an adequate cause of what follows. We are passive insofar as we are only a partial cause.'],
    ['desert', 'What objection about responsibility remains even if rational activity increases agency?', 'A critic can ask whether the account justifies deserved blame or only forward-looking responses such as protection and education.']
  ],
  'kant-categorical-imperative': [
    ['categorical', 'How does a categorical imperative differ from a hypothetical one?', 'A hypothetical imperative binds given an adopted goal. A categorical moral requirement binds rational agents independently of their preferences.'],
    ['moral-worth', 'How can an honest merchant act in accordance with duty without acting from duty?', 'The merchant may charge fairly solely to protect a profitable reputation. The act conforms outwardly, but duty does not determine the will.'],
    ['false-promise', 'Why does the false-promise maxim fail Kant’s test of universal law?', 'If the maxim governed everyone, credible promising would break down. The plan relies on a practice its universal adoption would undermine.'],
    ['mere-means', 'Why does dealing with a baker differ from treating someone merely as a means?', 'Cooperation can respect each party’s informed agency. Deception treats the other person as an instrument by preventing informed participation.'],
    ['maxim-objection', 'Why is the formulation of a maxim a challenge for universalization?', 'An agent may add arbitrary details to disguise a convenient personal exception as a general rule. The test needs a way to identify relevant descriptions.']
  ],
  'plato-tripartite-soul': [
    ['parts', 'What distinguishes reason, spirit, and appetite in Plato’s account?', 'Reason deliberates about the good of the whole. Spirit concerns indignation, honor, and defense. Appetite includes bodily desires and acquisitive striving.'],
    ['opposites', 'What qualifications matter to Plato’s principle about doing or undergoing opposites?', 'The opposites must be simultaneous, in the same respect, and toward the same object. These qualifications matter when interpreting motivational conflict.'],
    ['leontius', 'What is Leontius’s anger at wanting to look at corpses meant to show?', 'It suggests that spirit can oppose appetite, supporting a distinction between those motivational sources.'],
    ['moderation-justice', 'How does moderation differ from justice in the ordered soul?', 'Moderation is agreement about which part should govern. Justice is each part doing its work without taking over another part’s role.'],
    ['discipline-objection', 'Why might a disciplined wrongdoer challenge Plato’s account of psychic justice?', 'A wrongdoer may display impressive internal consistency. Plato must explain why genuinely rational order would still rule out harming others.']
  ],
  'rawls-distributive-fairness': [
    ['scope', 'What is included in the basic structure that Rawls evaluates?', 'It includes constitutional, economic, and other major institutions that shape people’s life prospects and opportunities.'],
    ['primary-goods', 'Why are primary goods useful to parties behind the veil of ignorance?', 'Liberties, opportunities, and resources support different possible life plans. The parties can care about these without knowing their own commitments.'],
    ['lexical-priority', 'Why can higher total income fail to justify an institutional arrangement for Rawls?', 'Basic liberties and fair opportunity have priority over distributive benefits. Economic gains cannot compensate for violations of those prior requirements.'],
    ['comparison', 'Among prospects (30, 30), (45, 90), and (40, 150), which does the difference principle favor if higher priorities are equal?', 'It favors (45, 90). Its least advantaged representative group has better prospects than the corresponding groups under either alternative.'],
    ['metric-objection', 'What do capability theorists question about using primary goods to measure advantage?', 'Equal resources or rights can translate into different real opportunities, for example because of disability. What people can actually do or be also matters.']
  ]
};
