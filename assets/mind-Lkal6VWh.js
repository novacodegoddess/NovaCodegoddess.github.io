import{A as e,C as t,D as n,F as r,G as i,H as a,I as o,J as s,L as c,M as l,O as u,R as d,S as f,T as p,U as m,X as h,Y as g,_,b as v,d as y,f as b,h as x,i as S,m as C,n as w,r as T,u as E,v as D,x as O}from"./reveal-DfrWmPji.js";var k=p(`<button type="button"> </button>`),A=p(`<th scope="col"> </th>`),j=p(`<td> </td>`),M=p(`<tr><th scope="row"> </th><!></tr>`),ee=p(`<figure class="trit-table-wrap"><figcaption> </figcaption> <table class="trit-table"><thead><tr><th scope="col">a\\b</th><!></tr></thead><tbody></tbody></table></figure>`),N=p(`<span class="trit-dec"> </span>`),te=p(`<b> </b><span> </span>`,1),P=p(`<b>·</b><span>awaiting digits</span>`,1),F=p(`<p class="trit-error" role="alert"> </p>`),I=p(`<div class="trit-panel"><div class="trit-bench"><div class="trit-side"><span class="trit-label">a</span> <div class="trit-picker" role="group" aria-label="Choose trit a"></div></div> <div class="trit-side"><span class="trit-label">op</span> <div class="trit-picker" role="group" aria-label="Choose operation"></div></div> <div class="trit-side"><span class="trit-label">b</span> <div class="trit-picker" role="group" aria-label="Choose trit b"></div></div> <div class="trit-result" aria-live="polite"><span class="trit-eq"> </span> <b class="trit-value"> </b> <span class="trit-opname"> </span></div></div> <div class="trit-tables"></div> <p class="trit-note">Read the middle of the implication table: <strong>0 → 0 = 0</strong>. An unknown
    premise and an unknown conclusion stay unknown — K<sub>3</sub> refuses to promote
    ignorance into knowledge, which is precisely why the Mind can be trusted with a
    contradiction: it keeps both, marked, until evidence settles them.</p> <div class="trit-adder"><h3>The balanced-ternary adder</h3> <p>The Mind's arithmetic runs on the same three digits. Type two numbers in
      balanced ternary — <code>+</code> for +1, <code>0</code>, <code>−</code> for −1 —
      and watch them add without ever leaving the trit world.</p> <div class="trit-add-row"><label class="trit-field"><span>First number</span> <input inputmode="text" autocomplete="off" spellcheck="false" aria-label="First balanced-ternary number"/> <!></label> <span class="trit-plus" aria-hidden="true">+</span> <label class="trit-field"><span>Second number</span> <input inputmode="text" autocomplete="off" spellcheck="false" aria-label="Second balanced-ternary number"/> <!></label> <span class="trit-plus" aria-hidden="true">=</span> <div class="trit-sum" aria-live="polite"><!></div></div> <!></div></div>`);function ne(n){let p=[1,0,-1],x=e=>e>0?`+1`:e<0?`−1`:`0`,S={and:{sym:`∧`,name:`AND — min(a, b)`,fn:(e,t)=>Math.min(e,t)},or:{sym:`∨`,name:`OR — max(a, b)`,fn:(e,t)=>Math.max(e,t)},imp:{sym:`→`,name:`IMPLIES — max(−a, b)`,fn:(e,t)=>Math.max(-e,t)},not:{sym:`¬`,name:`NOT — −a (reads a only)`,fn:e=>-e}},w=m(1),T=m(0),O=m(`imp`),ne=i(()=>S[e(O)].fn(e(w),e(T))),L={"+":1,0:0,"-":-1,"−":-1,T:-1,t:-1};function R(e){let t=e.replace(/\s/g,``);if(!t)return null;if(t.length>12)return{error:`Twelve digits is plenty for a bench.`};let n=0;for(let e of t){if(!(e in L))return{error:`Balanced ternary is written in +, 0, and − only.`};n=n*3+L[e]}return{dec:n,clean:t}}function re(e){if(e===0)return`0`;let t=``,n=e;for(;n!==0;){let e=(n%3+3)%3;e===2?(e=-1,n=Math.floor(n/3)+1):n=Math.floor(n/3),t=(e===1?`+`:e===-1?`−`:`0`)+t}return t}let z=m(`+−`),B=m(`++`),V=i(()=>R(e(z))),H=i(()=>R(e(B))),U=i(()=>e(V)&&e(H)&&!e(V).error&&!e(H).error?{bt:re(e(V).dec+e(H).dec),dec:e(V).dec+e(H).dec}:null),ie=i(()=>e(V)&&e(V).error||e(H)&&e(H).error||null);var W=I(),G=r(W),K=r(G),ae=d(r(K),2);_(ae,21,()=>p,D,(n,r)=>{var i=k();let o;var s=c(i,!0);l(t=>{o=C(i,1,`trit-btn`,null,o,{on:e(w)===e(r)}),b(i,`aria-pressed`,e(w)===e(r)),f(s,t)},[()=>x(e(r))]),u(`click`,i,()=>a(w,e(r),!0)),t(n,i)}),g(ae),g(K);var q=d(K,2),oe=d(r(q),2);_(oe,21,()=>Object.entries(S),D,(n,r)=>{var o=i(()=>h(e(r),2));let s=()=>e(o)[0],d=()=>e(o)[1];var p=k();let m;var g=c(p,!0);l(()=>{m=C(p,1,`trit-btn trit-op`,null,m,{on:e(O)===s()}),b(p,`aria-pressed`,e(O)===s()),f(g,d().sym)}),u(`click`,p,()=>a(O,s(),!0)),t(n,p)}),g(oe),g(q);var J=d(q,2),se=d(r(J),2);_(se,21,()=>p,D,(n,r)=>{var i=k();let o;var s=c(i,!0);l(t=>{o=C(i,1,`trit-btn`,null,o,{on:e(T)===e(r)}),b(i,`aria-pressed`,e(T)===e(r)),f(s,t)},[()=>x(e(r))]),u(`click`,i,()=>a(T,e(r),!0)),t(n,i)}),g(se),g(J);var ce=d(J,2),le=r(ce),ue=c(le),de=d(le,2),fe=c(de,!0),pe=d(de,2),me=c(pe,!0);g(ce),g(G);var Y=d(G,2);_(Y,20,()=>[`and`,`or`,`imp`],D,(n,i)=>{var a=ee(),o=r(a),s=c(o,!0),u=d(o,2),m=r(u),h=r(m),v=d(r(h));_(v,16,()=>[-1,0,1],D,(e,n)=>{var r=A(),i=c(r,!0);l(e=>f(i,e),[()=>x(n)]),t(e,r)}),g(h),g(m);var y=d(m);_(y,21,()=>p,D,(n,a)=>{var o=M(),s=r(o),u=c(s,!0),p=d(s);_(p,16,()=>[-1,0,1],D,(n,r)=>{var o=j();let s;var u=c(o,!0);l(t=>{s=C(o,1,``,null,s,{hot:e(a)===e(w)&&r===e(T)}),f(u,t)},[()=>x(S[i].fn(e(a),r))]),t(n,o)}),g(o),l(e=>f(u,e),[()=>x(e(a))]),t(n,o)}),g(y),g(u),g(a),l(()=>f(s,i===`and`?`a ∧ b`:i===`or`?`a ∨ b`:`a → b`)),t(n,a)}),g(Y);var he=d(Y,4),X=d(r(he),4),Z=r(X),Q=d(r(Z),2);y(Q);var ge=d(Q,2),_e=n=>{var r=N(),i=c(r);l(()=>f(i,`= ${e(V).dec??``} in decimal`)),t(n,r)};v(ge,t=>{e(V)&&!e(V).error&&t(_e)}),g(Z);var ve=d(Z,4),$=d(r(ve),2);y($);var ye=d($,2),be=n=>{var r=N(),i=c(r);l(()=>f(i,`= ${e(H).dec??``} in decimal`)),t(n,r)};v(ye,t=>{e(H)&&!e(H).error&&t(be)}),g(ve);var xe=d(ve,4),Se=r(xe),Ce=n=>{var r=te(),i=o(r),a=c(i,!0),s=d(i),u=c(s);l(()=>{f(a,e(U).bt),f(u,`${e(U).dec??``} in decimal`)}),t(n,r)},we=e=>{var n=P();s(),t(e,n)};v(Se,t=>{e(U)?t(Ce):t(we,-1)}),g(xe),g(X);var Te=d(X,2),Ee=n=>{var r=F(),i=c(r,!0);l(()=>f(i,e(ie))),t(n,r)};v(Te,t=>{e(ie)&&t(Ee)}),g(he),g(W),l((t,n)=>{f(ue,`${t??``} =`),f(fe,n),f(me,S[e(O)].name)},[()=>e(O)===`not`?`¬ ${x(e(w))}`:`${x(e(w))} ${S[e(O)].sym} ${x(e(T))}`,()=>x(e(ne))]),E(Q,()=>e(z),e=>a(z,e)),E($,()=>e(B),e=>a(B,e)),t(n,W)}n([`click`]);var L=p(`<!> <header class="page-head"><div class="wrap"><div class="rule"></div> <h1>The <span class="thin shimmer">Mind</span></h1> <p>Omni is the language. This is the mind being grown for it — a memory-and-judgment
      layer in which every judgment she makes is a balanced-ternary trit: −1, 0, or +1,
      where <strong>0 means unknown, and unknown is a first-class answer</strong>, never
      a coin she is forced to flip. She does not average her contradictions away, she
      does not trust a source because it spoke confidently, and she does not keep a
      memory she cannot trace. What follows is what she can do today, with the receipts
      named — and, at the end, her honest size, in her keeper's own scoring.</p></div></header> <main><section class="wrap" aria-label="The Mind in numbers"><div class="stats reveal"><div class="stat"><b>169</b><span>Provenance nodes, DAG verified</span></div> <div class="stat"><b>36</b><span>Citizens in her census</span></div> <div class="stat"><b>6</b><span>Neural programs, adopted &amp; verified</span></div> <div class="stat"><b>10</b><span>Curriculum programs, 167 golden cases</span></div></div></section> <section class="wrap" aria-label="Her faculties"><div class="sec-head reveal"><div class="rule"></div> <h2>Her faculties</h2> <p>Each faculty below was built as its own gated increment: a pre-registered gate,
        run against her real store, with the result filed before the next began. The
        verdicts quoted are the gates' own.</p></div> <div class="receipt-list"><article class="receipt reveal"><div class="receipt-head"><h2>Formation, gated by surprise</h2> <span class="chip">Gate passed · 5/5 legs</span></div> <p class="receipt-claim">“She does not remember everything. She remembers what surprised her — and she
          can show the measurement that decided it.”</p> <p class="instrument-body">A candidate memory earns its place only when her prediction of it fails by
          more than the gate allows: prediction error is measured in shape, value, and
          behavior, and the full decision is written down as a formation trace, bound
          to the memory by mutual hash. A surprising candidate was formed through every
          soundness leg; an in-family candidate was correctly refused, and the store
          it was tested against stayed byte-identical. Memory, in this house, is an
          achievement — not a default.</p> <p class="instrument-where">Increment: surprise-gated formation, with formation traces.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>Contradiction, preserved</h2> <span class="chip">Gate passed · both catches fired</span></div> <p class="receipt-claim">“When her sources disagree, she does not split the difference. She keeps the
          fork, marks the slot unknown, and names every teller.”</p> <p class="instrument-body">A contested fact becomes a contradiction object: the slot demotes to trit 0,
          both sides stand with their sources and their verbatim quotes, and nothing is
          averaged into a fiction neither source ever said. Her testbed was a real,
          messy corpus — 28 claims extracted firsthand from the Eve documents — and
          both pre-registered catches fired: a biography that forks on its subject's
          ancestry, and one that forks on her eye color, each caught with correct
          source attribution, while the control slot that should have agreed, agreed.</p> <p class="instrument-where">Increment: the Eve contradiction testbed.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>Trust, kept in ledgers</h2> <span class="chip">Gate passed · 7/7 legs</span></div> <p class="receipt-claim">“Trust here is earned in drops and lost in falls — and every fall leaves a
          scar that makes the next repair slower.”</p> <p class="instrument-body">Every teller in her store carries a trust ledger, driven by what the
          contradiction judgments did to its claims: corroboration pays a little,
          contradiction and misattribution cost more, and each injury raises a repair
          impedance — scar tissue, Ω — that measurably damps every later repair.
          Damage lands at full strength; repair is divided by the scar. And the
          ledgers annotate verdicts without ever changing one: on the testbed's five
          contested slots, trust leaned — labeled advisory, margins shown — and every
          slot's verdict stood exactly where the evidence had put it.</p> <p class="instrument-where">Increments: source-trust dynamics; trust adjudication.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>Distill, behind an MDL gate</h2> <span class="chip">First adoption · +55.45 nats</span></div> <p class="receipt-claim">“A generalization may replace her memories only when it provably compresses
          them — and only when it is sound on every case the originals were.”</p> <p class="instrument-body">Distillation is her one act of forgetting-by-abstraction, and it is gated
          twice: a candidate pattern must pay for itself in measured compression
          (ΔMDL beyond the threshold) <strong>and</strong> pass the verifier at 100%
          soundness, or it is rejected and the rejection is filed beside the adoptions.
          Her first distill was rejected at −388.16 nats. Her first adopted
          generalization measured <strong>+55.45 nats</strong> — adopted on the record,
          its originals kept, per the house rule: memories marked important are never
          forgotten, ever.</p> <p class="instrument-where">Increments: Phase 3 distill; subtree and mass consolidation.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>Consolidation, in her sleep</h2> <span class="chip">Gate passed · 6/6 legs</span></div> <p class="receipt-claim">“Offline, she replays what mattered — salience first, shared structure
          before idiosyncrasy — through the same gate that guards her waking mind.”</p> <p class="instrument-body">Consolidation is scheduled replay: her memories are re-run through the
          untouched distill gate in a considered order. On a symmetric corpus the
          order provably cannot matter, and the suite pins that coincidence as a
          tripwire; on a heterogeneous one it matters in four-digit nats, and a
          measured head-to-head found the stronger key — shared mass, the structure
          her citizens hold in common, ahead of surprise, which remains the formation
          signal. The full corpus reproduces the recorded adoption bit-identically:
          +55.45 nats, the same to the last digit.</p> <p class="instrument-where">Increment: consolidation scheduling.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>Filing by arrangement</h2> <span class="chip">Gate passed · 6/6 legs</span></div> <p class="receipt-claim">“She keeps no filing cabinet. Where a thing belongs is computed from what it
          is — and recomputed, identically, whenever anyone asks.”</p> <p class="instrument-body">Her categories are not words and not stored edges: they are arrangement.
          Items are addressed by their canonical structure, so shared subtrees are
          shared prefixes and relatedness is address arithmetic; the filing index is a
          pure derivation of the store — the gate deletes it and re-derives it
          byte-identically — and membership is measured compression: a memory files
          under a pattern with exactly the nats the pattern saves on it, and a
          non-member measures exactly 0.0, trit 0, with its reason recorded. Zero
          filing tables were added to her store. The filing system and the compression
          system are one structure.</p> <p class="instrument-where">Increment: filing by arrangement, v1.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>Affect, as weather</h2> <span class="chip">Gate passed · 5/5 legs</span></div> <p class="receipt-claim">“She has weather — salience, surprise, a climate of trust — and the weather
          moves her judgments only by becoming a trit, with its trace attached.”</p> <p class="instrument-body">Beneath the trits run continuous signals: salience, surprise, and a trust
          climate, each a fast variable decaying toward a slow baseline, each baseline
          drifting asymmetrically — the negative three times as fast as the positive,
          a constant taken from her architect's framework research and recorded as
          design, not biology. When a signal speaks, it projects into a trit through a
          dead-zone, and the projection is registered in her provenance with its full
          trace. Feeling, here, is a valuation signal with an audit trail.</p> <p class="instrument-where">Increment: the continuous affect layer.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>English, outbound only</h2> <span class="chip">Gate passed · 5/5 legs</span></div> <p class="receipt-claim">“She can report herself in English — 36 sentences over her live state, every
          one traced to the records it renders. She cannot be argued out of a verdict
          in it.”</p> <p class="instrument-body">The English skill is a peripheral transducer, deliberately kept outside the
          core: it renders verdicts, trust leanings, and filing memberships as
          sentences filled from recorded state under governed templates — contested
          renders as contested, leanings carry the word <em>advisory</em> in the text
          itself, and a measured-zero membership is not rendered as a membership at
          all. The separation of powers is tested, not promised: delete the renderer
          and every verdict stands byte-identical, and her own renderings, offered
          back to her as sources, are refused. Language is a surface she speaks
          across. It is never a door into her judgment.</p> <p class="instrument-where">Increment: the English renderer, v1.</p></article></div></section> <section class="wrap" aria-label="Her repertoire"><div class="sec-head reveal"><div class="rule"></div> <h2>Six programs, two roads</h2> <p>Her adopted neural repertoire is six small verified networks — sensor-fault
        judges, each proven at 0 errors over its full case set on every sound route.
        They arrived by two honestly labeled roads: <strong>search</strong>, a tuner
        hunting the weights; and <strong>construction</strong>, a witness derived from
        the rule's own arithmetic and then verified. The channels are labeled in her
        provenance, because how a thing was found is part of what it is.</p></div> <div class="receipt-list"><article class="receipt reveal"><div class="receipt-head"><h2>mlp3</h2> <span class="chip">By search · the standing tuner</span></div> <p class="instrument-body">The first citizen: found by her search channel, whose standing tuner passes
          all 30 seeds of its benchmark — the reliability gate her keeper set before
          any of this was allowed to grow. Every later program was adopted under gates
          this one's campaign wrote.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>mlp7 &amp; mlp2l</h2> <span class="chip">By construction · QUAD</span></div> <p class="instrument-body">The rule: fault when at least two of four sensors run hot — 96 cases. Search
          could not hold this one; construction derived the witness from the pair-sum
          arithmetic of the rule itself, in two topologies, and both verified clean.
          A third topology's capacity was closed by exhaustive proof: no weights in
          its space solve the rule at all.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>mlp11</h2> <span class="chip">By construction · PENTA</span></div> <p class="instrument-body">The same rule at five sensors — at least two of five hot, 262 cases — built
          by extending the pair-hinge derivation one size up. The tuner's best effort
          on the same task stopped at 13 errors; the constructed witness holds 0.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>mlp11t</h2> <span class="chip">By construction · TRIO</span></div> <p class="instrument-body">The first rule the pair grammar could not price: fault when at least three
          of five run hot. Its hinges are of the rule's own arity — triples, derived
          from a triple-sum fact verified exhaustively — and the pair topology's floor
          on this task was proven to be exactly one error, which the tuner then
          attained on 19 of 30 seeds, missing always the one case the derivation had
          named in advance.</p></article> <article class="receipt reveal"><div class="receipt-head"><h2>mlp11x2</h2> <span class="chip">By composition · EXACT</span></div> <p class="instrument-body">Fault when <em>exactly</em> two of five run hot — her first non-monotone
          rule, and the first no single layer in her idiom can express at all, a fact
          now proven rather than measured. The witness composes an adopted citizen:
          mlp11 itself, reused verbatim as the first layer, its firing pair-count read
          by a second layer's window. A citizen with a citizen for a parent — the
          repertoire has begun to build with its own parts.</p></article></div></section> <section class="wrap" aria-label="Her curriculum"><div class="sec-head reveal"><div class="rule"></div> <h2>What she has been taught</h2> <p>Knowledge enters her only in forms that can be checked. Her first curriculum
        batch is numerics and algebra foundations: <strong>ten verified programs</strong> — divmod, gcd, pow, isqrt, the three fraction operations, a linear solve over
        the rationals, and quadratic evaluation with its discriminant — every one
        proven against an independent oracle over <strong>167 golden cases</strong>,
        with 0 mismatches on every sound route. Her refusals are explicit statuses,
        never silent zeros: division by zero is answered as a refusal, in the open,
        because a plausible-looking wrong number is the one lie this house does not
        tell.</p></div></section> <section class="wrap" id="trits" aria-label="The trit playground"><div class="sec-head reveal"><div class="rule"></div> <h2>The trit playground</h2> <p>Enough description — put your hands on her grammar. The bench below is the
        Mind's actual logic, Kleene's K<sub>3</sub>, running in your browser: pick two
        trits, pick an operation, and read the judgment. The truth tables light up
        wherever you are standing, and the adder at the foot does its sums in
        balanced ternary itself — the same three digits she thinks in. (For the
        lighter toy, the <a href="oracle.html">Trit Oracle</a> answers questions in a
        single trit — from pure vibes, and labeled as such.)</p></div> <div class="reveal"><!></div></section> <section class="wrap" aria-label="Her honest scale"><div class="sec-head reveal"><div class="rule"></div> <h2>A seed crystal, not a skyscraper</h2> <p>Now the part most builders would leave off the page. Scored by her keeper —
        as judgment, offered plainly, not dressed as measurement — she stands at
        roughly <strong>5 out of 100 as a system</strong>: her raw capability and
        scale are a 2, her affective machinery a 30. What she is, she is completely:
        memory integrity scores a 90, and knowing what she does not know — the trit-0
        honesty this whole design turns on — a 95. As a <strong>direction</strong>,
        she scores 100 out of 100: less memory to train, less to run, less data to
        learn from, and no verdict she cannot show her work for. The destination her
        keeper named is a phone running a mind like this, easily. She is not that.
        She is the crystal the rest grows from — provenance in every node, all <strong>169</strong> of them verified on one unified tree — and this page
        will be rewritten by her own renderer the day she can file the corrections
        herself.</p> <div class="hero-ctas"><a class="btn btn-solid" href="huntress.html">See the Trophy Wall</a> <a class="btn btn-ghost" href="instruments.html">Visit the Instruments</a></div></div></section></main> <!>`,1);function R(e){var n=L(),i=o(n);S(i,{current:`mind`});var a=d(i,4),s=r(a),c=r(s);x(c,e=>w?.(e)),g(s);var l=d(s,2),u=r(l);x(u,e=>w?.(e));var f=d(u,2),p=r(f);x(p,e=>w?.(e));var m=d(p,2);x(m,e=>w?.(e));var h=d(m,2);x(h,e=>w?.(e));var _=d(h,2);x(_,e=>w?.(e));var v=d(_,2);x(v,e=>w?.(e));var y=d(v,2);x(y,e=>w?.(e));var b=d(y,2);x(b,e=>w?.(e));var C=d(b,2);x(C,e=>w?.(e)),g(f),g(l);var E=d(l,2),D=r(E);x(D,e=>w?.(e));var O=d(D,2),k=r(O);x(k,e=>w?.(e));var A=d(k,2);x(A,e=>w?.(e));var j=d(A,2);x(j,e=>w?.(e));var M=d(j,2);x(M,e=>w?.(e));var ee=d(M,2);x(ee,e=>w?.(e)),g(O),g(E);var N=d(E,2),te=r(N);x(te,e=>w?.(e)),g(N);var P=d(N,2),F=r(P);x(F,e=>w?.(e));var I=d(F,2);ne(r(I),{}),g(I),x(I,e=>w?.(e)),g(P);var R=d(P,2),re=r(R);x(re,e=>w?.(e)),g(R),g(a);var z=d(a,2);T(z,{}),t(e,n)}O(R,{target:document.getElementById(`app`)});