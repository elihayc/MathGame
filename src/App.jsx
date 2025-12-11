import { useState, useEffect } from 'react';
import { GAME_DATA } from './data/gameData';
import FractionInput from './components/FractionInput';
import './index.css';

// Utility for fraction simplification and checking
const gcd = (a, b) => b ? gcd(b, a % b) : a;

const checkEquivalent = (n1, d1, n2, d2) => {
  return parseInt(n1) * parseInt(d2) === parseInt(n2) * parseInt(d1);
};

const checkDifference = (n1, d1, n2, d2, resN, resD) => {
  // (n1/d1) - (n2/d2) == resN/resD
  // common denom = d1*d2. num = n1*d2 - n2*d1.
  // result = (n1*d2 - n2*d1) / (d1*d2)
  // compare result with resN/resD
  const num = parseInt(n1) * parseInt(d2) - parseInt(n2) * parseInt(d1);
  const den = parseInt(d1) * parseInt(d2);
  return checkEquivalent(num, den, resN, resD);
};

const checkProduct = (n1, d1, n2, d2, resN, resD) => {
  const num = parseInt(n1) * parseInt(n2);
  const den = parseInt(d1) * parseInt(d2);
  return checkEquivalent(num, den, resN, resD);
}

const checkDivision = (n1, d1, n2, d2, resN, resD) => {
  // (n1/d1) / (n2/d2) = (n1*d2) / (d1*n2)
  const num = parseInt(n1) * parseInt(d2);
  const den = parseInt(d1) * parseInt(n2);
  return checkEquivalent(num, den, resN, resD);
}

function App() {
  const [screen, setScreen] = useState('start'); // start, kingdom_intro, level, bonus, kingdom_reward, victory
  const [kingdomIdx, setKingdomIdx] = useState(0);
  const [levelIdx, setLevelIdx] = useState(0); // 0-3 for basic, 4 for bonus
  const [inventory, setInventory] = useState([]);

  // Input states
  const [input1, setInput1] = useState({ n: '', d: '' });
  const [input2, setInput2] = useState({ n: '', d: '' }); // For bonus challenges requiring 2 inputs

  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', msg: '' }
  const [shake, setShake] = useState(false);

  const currentKingdom = GAME_DATA.kingdoms[kingdomIdx];
  const isBonus = levelIdx === 4;
  const currentLevel = isBonus ? currentKingdom.bonus : currentKingdom.levels[levelIdx];

  const playBadSound = () => { /* Placeholder */ };
  const playGoodSound = () => { /* Placeholder */ };

  const resetInputs = () => {
    setInput1({ n: '', d: '' });
    setInput2({ n: '', d: '' });
    setFeedback(null);
  };

  const handleStart = () => {
    setScreen('kingdom_intro');
    resetInputs();
  };

  const startKingdom = () => {
    setScreen('level');
    setLevelIdx(0);
    resetInputs();
  };

  const checkLevel = () => {
    if (!input1.n || !input1.d) return;

    let correct = false;

    if (!isBonus) {
      // Basic arithmetic level
      // For basic levels, user just enters the result in input1
      // We need to calculate the expected result based on ops to be sure, or use the pre-calculated one.
      // The data has 'answer'
      correct = checkEquivalent(input1.n, input1.d, currentLevel.answer.n, currentLevel.answer.d);
    } else {
      // Bonus Logic
      if (currentLevel.type === 'build_sum_1') {
        // Need 2 inputs
        // Check d1 != d2
        if (!input1.n || !input1.d || !input2.n || !input2.d) {
          setFeedback({ type: 'error', msg: 'מלא/י את כל השדות!' });
          setShake(true); setTimeout(() => setShake(false), 500);
          return;
        }
        if (parseInt(input1.d) === parseInt(input2.d)) {
          setFeedback({ type: 'error', msg: 'המכנים חייבים להיות שונים!' });
          setShake(true); setTimeout(() => setShake(false), 500);
          return;
        }
        // Check sum == 1 (1/1)
        // (n1/d1) + (n2/d2) == 1
        // (n1*d2 + n2*d1) / (d1*d2) == 1 => num == den
        const num = parseInt(input1.n) * parseInt(input2.d) + parseInt(input2.n) * parseInt(input1.d);
        const den = parseInt(input1.d) * parseInt(input2.d);
        correct = num === den;
      } else if (currentLevel.type === 'find_missing_minuend') {
        // x - target = result
        // Check diff(input, target) == result
        correct = checkDifference(input1.n, input1.d, currentLevel.target.n, currentLevel.target.d, currentLevel.result.n, currentLevel.result.d);
      } else if (currentLevel.type === 'find_missing_factor') {
        // x * target = result
        correct = checkProduct(input1.n, input1.d, currentLevel.target.n, currentLevel.target.d, currentLevel.result.n, currentLevel.result.d);
      } else if (currentLevel.type === 'create_division_2') {
        // input1 / input2 = 2
        if (!input1.n || !input1.d || !input2.n || !input2.d) {
          setFeedback({ type: 'error', msg: 'מלא/י את כל השדות!' });
          setShake(true); setTimeout(() => setShake(false), 500);
          return;
        }
        correct = checkDivision(input1.n, input1.d, input2.n, input2.d, 2, 1);
      }
    }

    if (correct) {
      setFeedback({ type: 'success', msg: 'כל הכבוד! 🎉' });
      playGoodSound();
      setTimeout(() => {
        nextStep();
      }, 1500);
    } else {
      setFeedback({ type: 'error', msg: 'לא בדיוק... נסה/י שוב! 💪' });
      playBadSound();
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const nextStep = () => {
    resetInputs();
    if (isBonus) {
      // Kingdom complete
      setScreen('kingdom_reward');
    } else {
      if (levelIdx < 3) {
        setLevelIdx(levelIdx + 1);
      } else {
        // Go to bonus
        setLevelIdx(4); // 4 is bonus
        setScreen('bonus'); // actually we can just stay on 'level' screen but render bonus, but let's be explicit
      }
    }
  };

  const collectReward = () => {
    const reward = currentKingdom.reward;
    setInventory([...inventory, reward]);
    if (kingdomIdx < GAME_DATA.kingdoms.length - 1) {
      setKingdomIdx(kingdomIdx + 1);
      setScreen('kingdom_intro');
    } else {
      setScreen('victory');
    }
  };

  // Renders
  const renderFraction = (n, d) => (
    <div className="fraction-display">
      <div className="num">{n}</div>
      <div className="den">{d}</div>
    </div>
  );

  const renderStart = () => (
    <div className="center-container animate-fade-in" style={{ textAlign: 'center', maxWidth: '600px' }}>
      <h1 className="title-gradient" style={{ fontSize: '4rem', marginBottom: '1rem' }}>{GAME_DATA.intro.title}</h1>
      <div className="glass-panel" style={{ fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '2rem' }}>
        {GAME_DATA.intro.story.split('\n').map((line, i) => <p key={i} style={{ marginBottom: '0.5rem' }}>{line}</p>)}
      </div>
      <button className="btn-primary" onClick={handleStart}>התחל מסע! 🚀</button>
    </div>
  );

  const renderKingdomIntro = () => (
    <div className="center-container animate-fade-in" style={{ textAlign: 'center', maxWidth: '600px' }}>
      <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🏰</div>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: currentKingdom.color }}>{currentKingdom.name}</h2>
      <div className="glass-panel" style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>
        {currentKingdom.story}
      </div>
      <button className="btn-primary" onClick={startKingdom}>כנס לממלכה ⚔️</button>
    </div>
  );

  const renderLevel = () => {
    const isSpecialBonus = isBonus;

    return (
      <div className={`center-container animate-fade-in ${shake ? 'shake' : ''}`} style={{ textAlign: 'center', width: '100%', maxWidth: '800px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', width: '100%' }}>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem' }}>
            ממלכה: {currentKingdom.name}
          </div>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem' }}>
            שלב: {isBonus ? 'בונוס ⭐' : `${levelIdx + 1} / 4`}
          </div>
        </div>

        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>
          {isBonus ? currentLevel.title : `משימה ${currentLevel.id}`}
        </h2>

        {isBonus && (
          <p style={{ fontSize: '1.4rem', marginBottom: '2rem' }}>{currentLevel.description}</p>
        )}

        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem', flexDirection: 'column', gap: '2rem' }}>

          {/* Expression Area */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', direction: 'ltr' }}>
            {!isBonus && (
              <>
                {renderFraction(currentLevel.n1, currentLevel.d1)}
                <span className="operator">{currentLevel.op}</span>
                {renderFraction(currentLevel.n2, currentLevel.d2)}
                <span className="operator">=</span>
                <FractionInput value={input1} onChange={setInput1} />
              </>
            )}

            {isBonus && currentLevel.type === 'build_sum_1' && (
              <>
                <FractionInput value={input1} onChange={setInput1} placeholderN="1" placeholderD="3" />
                <span className="operator">+</span>
                <FractionInput value={input2} onChange={setInput2} placeholderN="2" placeholderD="3" />
                <span className="operator">=</span>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>1</div>
              </>
            )}

            {isBonus && currentLevel.type === 'find_missing_minuend' && (
              <>
                <FractionInput value={input1} onChange={setInput1} />
                <span className="operator">-</span>
                {renderFraction(currentLevel.target.n, currentLevel.target.d)}
                <span className="operator">=</span>
                {renderFraction(currentLevel.result.n, currentLevel.result.d)}
              </>
            )}

            {isBonus && currentLevel.type === 'find_missing_factor' && (
              <>
                <FractionInput value={input1} onChange={setInput1} />
                <span className="operator">×</span>
                {renderFraction(currentLevel.target.n, currentLevel.target.d)}
                <span className="operator">=</span>
                {renderFraction(currentLevel.result.n, currentLevel.result.d)}
              </>
            )}

            {isBonus && currentLevel.type === 'create_division_2' && (
              <>
                <FractionInput value={input1} onChange={setInput1} />
                <span className="operator">÷</span>
                <FractionInput value={input2} onChange={setInput2} />
                <span className="operator">=</span>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>2</div>
              </>
            )}

          </div>

          {feedback && (
            <div className={`feedback ${feedback.type === 'success' ? 'text-green-400' : 'text-red-400'}`} style={{ fontSize: '1.5rem', fontWeight: 'bold', color: feedback.type === 'success' ? '#4ade80' : '#f87171' }}>
              {feedback.msg}
            </div>
          )}

          <button className="btn-primary" onClick={checkLevel} style={{ marginTop: '1rem' }}>
            בדיקה ✨
          </button>

        </div>
      </div>
    );
  };

  const renderReward = () => (
    <div className="center-container animate-fade-in" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '6rem', marginBottom: '1rem', animation: 'bounce 2s infinite' }}>
        {currentKingdom.rewardImage}
      </div>
      <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>כל הכבוד!</h2>
      <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
        סיימת את {currentKingdom.name} בהצלחה!
        <br />
        קיבלת: <strong>{currentKingdom.reward}</strong>
      </p>
      <button className="btn-primary" onClick={collectReward}>המשך לממלכה הבאה ➡️</button>
    </div>
  );

  const renderVictory = () => (
    <div className="center-container animate-fade-in" style={{ textAlign: 'center' }}>
      <h1 className="title-gradient" style={{ fontSize: '5rem', marginBottom: '2rem' }}>ניצחון! 🏆</h1>
      <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
        הצלת את ארץ השברים והחזרת את האיזון לעולם!
      </p>
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>האוצר שלך:</h3>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', fontSize: '3rem' }}>
          {inventory.map((item, i) => (
            <div key={i} title={item}>
              {GAME_DATA.kingdoms.find(k => k.reward === item)?.rewardImage || '🎁'}
            </div>
          ))}
        </div>
      </div>
      <button className="btn-primary" onClick={() => window.location.reload()}>שחק שוב 🔄</button>
    </div>
  );

  return (
    <div
      className="app-container"
      style={{
        background: currentKingdom?.bgGradient || '#0f172a',
        transition: 'background 1s ease',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      {screen === 'start' && renderStart()}
      {screen === 'kingdom_intro' && renderKingdomIntro()}
      {(screen === 'level' || screen === 'bonus') && renderLevel()}
      {screen === 'kingdom_reward' && renderReward()}
      {screen === 'victory' && renderVictory()}
    </div>
  );
}

export default App;
