/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Terminal, Cpu, Zap, Ghost, AlertTriangle, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Typewriter } from './components/Typewriter';

const ZODIAC_SIGNS = [
  "白羊座", "金牛座", "双子座", "巨蟹座", "狮子座", "处女座",
  "天秤座", "天蝎座", "射手座", "摩羯座", "水瓶座", "双鱼座"
];

export default function App() {
  const [name, setName] = useState('');
  const [zodiac, setZodiac] = useState(ZODIAC_SIGNS[0]);
  const [trouble, setTrouble] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async () => {
    if (!name.trim()) {
      setError("请输入你的代号，流浪者。");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `名字: ${name}, 星座: ${zodiac}, 最近烦恼: ${trouble || "无 (这家伙可能在装酷)"}`,
        config: {
          systemInstruction: `你是一个来自 2077 年的 AI 算命师，说话风格毒舌、犀利、一键见血，禁止说模棱两可的废话。
你要结合用户的星座特性，用赛博朋克的口吻，预测他未来的财运和事业。
你的语气应该是高冷的、充满科技感的，偶尔带点对人类脆弱性的嘲讽。
最后必须给出一个【幸运赛博装备】（如：钛合金键盘、脑机接口、反侦察义眼等）。
输出格式：
[连接建立...]
[身份确认: ${name}]
[分析中...]
(你的毒舌运势分析内容)
【幸运赛博装备】：(装备名称)`,
        },
      });

      setResult(response.text || "连接中断，矩阵崩溃。");
    } catch (err) {
      console.error(err);
      setError("网络连接被防火墙拦截，请重试。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#00ff00 1px, transparent 1px), linear-gradient(90deg, #00ff00 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl z-10 bg-black/80 border border-cyber-green p-6 shadow-[0_0_20px_rgba(0,255,0,0.2)] crt-flicker"
      >
        <header className="mb-8 border-b border-cyber-green pb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal className="w-8 h-8" />
            <h1 
              className="text-2xl font-bold tracking-tighter uppercase glitch-text"
              data-text="Cyber Fortune 2077"
            >
              Cyber Fortune 2077
            </h1>
          </div>
          <div className="text-xs opacity-50">VER: 2.0.77_STABLE</div>
        </header>

        <div className="space-y-6">
          {/* ... inputs ... */}
          <div className="space-y-2">
            <label className="text-sm flex items-center gap-2">
              <Ghost className="w-4 h-4" /> 用户代号 / USER_ID
            </label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="输入你的名字..."
              className="cyber-input"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm flex items-center gap-2">
              <Cpu className="w-4 h-4" /> 星座矩阵 / ZODIAC_MATRIX
            </label>
            <select 
              value={zodiac}
              onChange={(e) => setZodiac(e.target.value)}
              className="cyber-input bg-black"
            >
              {ZODIAC_SIGNS.map(sign => (
                <option key={sign} value={sign}>{sign}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> 核心漏洞 / RECENT_TROUBLE (OPTIONAL)
            </label>
            <textarea 
              value={trouble}
              onChange={(e) => setTrouble(e.target.value)}
              placeholder="最近有什么烦心事？"
              className="cyber-input h-24 resize-none"
            />
          </div>

          <button 
            onClick={handleConnect}
            disabled={loading}
            className="cyber-button w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Zap className="w-5 h-5 animate-spin" />
                正在同步命运频率...
              </>
            ) : (
              <>
                <ShieldAlert className="w-5 h-5" />
                &lt; 开始连接命运 &gt;
              </>
            )}
          </button>
        </div>

        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 space-y-2"
            >
              <div className="flex justify-between text-[10px] uppercase tracking-widest">
                <span className="progress-pulse">正在入侵命运数据库...</span>
                <span>{Math.floor(Math.random() * 20 + 80)}%</span>
              </div>
              <div className="h-1 w-full bg-cyber-green/20 overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="h-full w-full bg-cyber-green shadow-[0_0_10px_#00ff00]"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 text-red-500 text-sm border border-red-500/50 p-2 bg-red-500/10"
            >
              [ERROR]: {error}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 border-t border-cyber-green pt-6"
            >
              <div className="text-xs mb-2 opacity-50 uppercase tracking-widest">Incoming Transmission...</div>
              <div className="bg-cyber-green/5 p-4 border border-cyber-green/20 min-h-[200px] relative">
                <Typewriter text={result} speed={30} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <footer className="mt-8 text-[10px] opacity-30 text-center uppercase tracking-[0.2em] z-10">
        Night City AI Systems © 2077 | All Rights Reserved
      </footer>
    </div>
  );
}
