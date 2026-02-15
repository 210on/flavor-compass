import React, { useState, useMemo, useEffect } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { RotateCcw, Award, Sparkles, ChevronDown, Search, X, MapPin, Info, Coffee as CoffeeIcon, Thermometer, Timer, ChevronUp, Globe, Maximize2, ThumbsUp, ThumbsDown, Filter } from 'lucide-react';
import { getPersonalityType, CalculationResult, ResultScores } from '../utils';
import { Coffee } from '../data';

interface ResultScreenProps extends CalculationResult {
  onRestart: () => void;
}

const FLAVOR_COLORS: Record<string, string> = {
  acidCitric: '#FACC15',
  acidStone: '#EC4899',
  acidTropical: '#F97316',
  bitterness: '#451A03',
  sweetChoco: '#D97706',
  body: '#78350F',
  cleanliness: '#38BDF8',
  sweetNutty: '#B45309',
  ferment: '#A855F7',
  vegetal: '#22C55E'
};

const FEEDBACK_STORAGE_KEY = 'coffee_feedback_v1';

const SimpleMap = ({ region: initialRegion, color }: { region: 'africa' | 'americas' | 'asia', color: string }) => {
  const [activeRegion, setActiveRegion] = useState<string>(initialRegion);
  const [isZoomed, setIsZoomed] = useState(true);

  // Grouped paths from the detailed trace
  const mapData = {
    // Americas: x < 160
    americas: `
      M69.4,56.5c-1.2.5-1.8,1.8-2.6,2.7-1.5,2-4.6,2.8-4.8,5.6-.3,1.7,2.1,3.5,1.3,5.2-1.3,1.4-2.6,2.8-2.7,4.8-.6,2.2-3.8,2.2-5.1,3.5-2,4.1,6.2,1.5,8.1,1,3.5-.8,2.6-6,6.6-5.7,1.2-.3.6-2,1.4-3.2,1.5-2.1,5.4-.6,6.8-2.7-1.5-1.9-5.1.8-7.2.6-2.3-.5-4.4-5.6-2.1-7.4,2-1.3,5.5-5.8.4-4.5Z
      M80.4,65.3c-.6.4.3.7.4,1.1,0,.6,0,1.1.8,1.1,3.3.3.7-3-1.2-2.2Z
      M27.1,78c2.3-.7,4.6,1,2.3,3.1-.1.6.4,1.1,0,1.7-1.1,1.4-2.9,3-4.8,2.4-.8-.2-1.4-.8-.8-1.5.3-.4.7-.8.5-1.3-.7-1.9,1.7-3.1,2.7-4.3Z
      M107.6,93.6c-9.1,2.2-5.2,5.6-2.2,11.3.4,1.3-.7,2.7-.1,4,.7,1.7,4.2,3.2,6.1,2.1,1.8-1.4-.5-3.9-.7-5.6,0-.8,2.5-1.2,1.3-2.1-1.2-.7-2-1-3-2.4-2.8-3.7.6-3.7,3-4.5,0-1.7-2.9-2.9-4.4-2.8Z
      M80.2,95.2c-2,.8-2.2,3.5-3.5,5.1-1.8,4.6,4.3,3.7,6.8,2.4,3.4-.6,6.2,1.8,9.6,1.3,5.1-1-.5-4.1-2.3-5.5-1.8-1.6-4.1-.3-6.2-.4-1.8-.8-1.6-3.7-4.5-2.8Z
      M70.6,113.4c.4,0,1.4-.2,1.8.2.4.6,1,.4,1.5.6.8.9-2.2.6-2.5.5-.4-.2-1.7-1.1-.8-1.4Z
      M84.1,125.2c.6,4.6,4.8,8.9,5.5,13.9,2.5,3.1,3.7,8,7.7,9.8,1.1-4.4-2.9-8.4-5.3-11.7-.8-3.9-3.5-11.3-7.9-11.9Z
      M49.5,163.1l.4.4-.4.4-.4-.4.4-.4Z
      M82.7,169.1c-1.3.7-1.6,3.3-.7,4.3.7.4,1.2-.8,1.9-.3.2,0,.4.2.6,0,.3-.3,0-1.1.3-1.5.2-.4.6-.7.6-1.2-.1-1.1-1.7-1.8-2.7-1.4Z
      M78.2,174.9c-.5.4-.6,1.9,0,2.2.6-.3.5-1.8,0-2.2h0Z
      M78.9,178.6c0,0-.3.2-.3.4.3.3,1.3,1.7,1.5.8-.2-.3-.9-.8-1.1-1.1h0Z
      M85,184.6l-.4.4.4.4.4-.4-.4-.4Z
      M85,186c-.5.3-.5,1.2,0,1.5.6-.2.5-1.2,0-1.5h0Z
      M85,188.3l-.4.4.4.4.4-.4-.4-.4Z
      M105.3,188.5c5,.4-2.2,16.1-3.3,19.1-3.1,3-6.7-1.8-5.9-4.9.3-1.1,1.1-2.1,1.3-3.2.4-1.5-.6-3.2.4-4.6.9-1.5,3.2-1.5,4.5-2.7,1.3-.9,1.6-3,3-3.7Z
      M146.9,39.3l.4.4-.4.4-.4-.4.4-.4Z
      M145.4,40c1.8,1.9-3,2.1,0,0h0Z
      M147.7,154.2c.4.8,1,1.7,1.7,2.6.4,1.2,0,3.2-1.4,3.4-2.1-.3-2.2-5.3-.3-5.9Z
    `,
    // Africa & Europe: 160 <= x < 290
    africa: `
      M181.2,28.3c1.6,0,2.9,1,4.4,1.5,1.9.7,4.3,0,6.1.9,1.8.8,2.9,3.2,1.8,4.9-.9,1.4-2.6.5-4.4,1.6-1.8.9-4.2,3.7-.3,1.3,2-1,4.2,0,6.3-.7,4.4-1.8,7.6,3.8,11.6,1.9,2.2-5.5,5.3,2.6,8.6,3.4,3.8,3,4.2-1.7,9.1,0,3.1.7,4.4.4,6.4-2.2,2.2-1.5,6.9-.5,7.8,1.9,2.4-.9,3.8-1.5,6.1.5,3.6,2.1,8.2.4,11.9,1.8,4,3.5,10.3,1.2,14.9,3.4,1.2,0,2.2-2.1,4-2.1,6.6-.4,11.9,4,17.2,7,3.2,1,8.9,3.1,3,6.2-4,1.1-5.2-3.9-10.5-.8-3,.7-.2,3-2,4.2-2.8,1.1-5.7,1.6-8.2,3.4-4.4,2.6-14.8,0-12.7,8.4-.6,2.5-1.8,4.8-3.7,6.7-2.9,3.5-4.8,6.5-5.8-.1-1.3-4.8,1.2-8.4,5.1-10.7,1.8-2,4.7-3.9,5.6-6.1-.9-.2-2.3,1.8-3.7,1.6-5.7-2.3-6.6.7-10.2,4-2.2,1.2-2.8-1.1-5.1-.7-3.7,1.1-8.4-1.4-11.6,1.7-1.5,2.4-10.1,7.1-6.2,9.6,2.1.7,4.9,1.8,7.1,1,2.5-1.6,2.4,8.5,1.1,9.6-.4.9.3,2.3-.4,3-2.3-.8-.2-9.4-2.2-9.7-1.7,5.7-4.6,13.2-10.6,16-3.6-.6-7.7,4-7.3,7.4,1,2.2,1.8,5.9-1.1,6.8-2.3.5-.5-5.1-4.8-7.8-1-.5-2.6.3-3,0-.8-1.6-.5-2.4-2.6-.9-5.5,4.9,2.5,2.6,2.5,4.6-8,7.6,7,9.5-5.8,21.6-4.8,4.2-7.7,1.4-10.3,8.4-2.8,1.2-.7-2.3-1.4-3.2-2.7-1.5-5.5,3.4-2.9,5.5,2.6,2.7,5,7.6,1.2,10.4-1.1.9-3.1,2.8-4.4,1.6-2.5-3-6.3-8.9-6.5-1.1,0,3.7,4.7,6.2,5,10,.3,3.9-3,1.4.4,6.1,1,1.7,3.7,2.7,2.9,5-.5,1.4-2,2.2-3.4,1.4-3.7-2.7-5-7.6-8.2-11-.9-1.2-3.1-2.6-2.7-4.2,1.1-1.2,2.8,0,4.1,1.1,4.5,4.4,2.6-.7,1.6-3.4-2.7-4.8.5-14.2-6.8-14.9-4.5-13.3-8.3-7.7-16.5-1.1-4.1,2-3.8,4.8-4.1,8.6-1,4.9-4.6,6.1-6.3.4-1.9-4.3-3.4-8.6-3.7-13.4-.1-.7-.1-1.4-.8-1.5-2.1,0-2.7-.2-3.3-2.3-5.5-7.6-10.7-2-17-5.8-1.9-1.2-4.3-.5-6.3-1.8-1.8-.9-2.9-4.6-5.2-3.9-1.6,2.5,3.9,8.6,6.8,7.5,3.1-1.4,4.2-.3,6.6,2.1,5.1,7.2-12.8,14.6-18,16.7-.9.3-2.3.9-1.9,2,2.5,3.6,12-4.1,8.5,5.1-2.4,8.1-11.5,12.3-14.8,19.7-1.4,4.7,1.8,8.7,1.5,13.6.4,6.1-5.3,5.8-7.5,9.8-1,2.4.6,5.5-1.3,7.6-3.2,3-2.8,7.7-6.4,10.6-3.7,4.8-9.1,5-14.4,5.1-2.7-.7-2.1-4.2-2.9-6.3-3.3-5-3.3-11.6-5.8-16.7-1.3-2.2-2.2-4.8-1.3-7.3,2.9-5.4,2.5-12.1-1-17.2-7.8-8.3,4.7-10.4-11.3-15.5-14.2,3.6-19.8,3.8-26.9-10.2-1.7-2.6-.5-5-.2-8.3-1.3-7.4,2.6-13.1,8-17.7,1.5-4,3.3-8.4,7.3-10.4,2.1-.6,4.5,0,6.5-.9,25.5-6.1,9.5,2.3,20.9,6.3,3.5,2.1,5.8,3,8.8-.2,2.6-1.4,5.2.9,7.7,1.4,5.7,1.9,15.5-.2,12.6-7.8-2.9-.3-6.4.7-9.2-.6-2.1-1-2.7-3.6-3.6-5.5-.7-1.5-2.7-1.4-3.3,0-.3.9.4,2,.2,2.9-4.1,5.4-5.4-6.9-8.9-7.7-1.6-.5-6.4-5.9-6.6-3.2.6,3.9,7.3,4.6,6,8.8-.6,1.8-3.7,5.2-5.1,2.8,0-.6,2.2-.9,2.4-2.1.3-2.7-3.5-3.6-5-5.5-2-2.8-3.3-3.7-6.6-2.3-2.2.4-4.1.7-5.7,2.9-3.8,3.7-5.9,10.6-12.4,8.4-2.6-.6-4.4-1.5-3.9-4.4.3-1.9,0-4.1.5-6,2.6-3.9,13.9,2,8.9-6.7-4.5-4.1-2.1-3.2,2.1-5.5,2.6-1.2,1.2-2-.5-2-1.7-.4-4.4,1.4-5.5.3.6-8.2,4.7-3.5-1.1-11.3-1-1.8,1.6-5.4,3.5-4.1.9,1,1.8,2.6,2.1,4.5.6,2.7,4.1,4.7,4.7,7.4.2.7.4,1.6,1.2,1.7,1.7.1,3.1-1.5,4.5-2.4,1.5-1.1,3.5-1.2,4-2.9.5-1.4-.1-3.1.2-4.5.2-1.3,2.6-2.9,3-.9-.3,2.9,2.4,2.4,2.1-.5-1.2-4.3-4.6-1-7.2-1.8-3.1-2.2-2.9-8,.9-9.7,5-3.7,11.4-7.5,13.6-13.7.3-.5.6-.9,1.2-1.2,2.3-.5,3.9-2.6,5.9-3.3,1.8-.4,3.5.5,5.3,0,2.7-.7,5.2.2,7.3,1.8,3.4,2.3,8.2,2.4,11.2,5.5,2.6,3-2.4,4.3-4.7,3.5-1.6-.3-3.1-.9-2.8,0,.5,1,2.5,4.5,3.8,4.7.8.1.9-.9,1.2-1.4.3-.8,1.7-.4,2.4-.9,1.1-1,2.1-2.3,3.7-2.7,2.6-.6,1.3-6.4,4.7-3.8.8.7.3,1.9.9,2.7,1.4.3,4.7-3,6.7-3.1,3.5-.6,7.9-.1,11.3-.4,1.8-.3,0-2.3-.1-3.3.5-.8,4.7.8,6.2,1.1,3.8,1.4,6.9,4.6,4.6-1.6-.4-2.4,1.8-4.3,3.2-6.1,3.7-4.2,4.4,2.5,4.2,5.2.6,2.8,2.2,6.6-.6,8.5-2.2,1.5-.9,1.9.8.9,1.3-1.1,3.5-4,3.4-5.7-3.1-.6-1.7-8.6-.2-7.5,2.8,6.5,1.3-1.4,8.4.5,1-.3-.7-3.2,1.8-4,5.8-.4,6.7-4.2,11.6-5.4,3.6-1.2,7.5-1.1,11.2-1.3,2.5-.8,4.5-3,7.1-3Z
      M243.5,94.9c1.8,1.9-3,2.1,0,0h0Z
      M240.5,97l.4.4-.4.4-.4-.4.4-.4Z
      M233.5,97.2c1.7.4,6.3,2.2,2.9,4.1-1.3.8-3.7.6-3.9,1.7-.2,2,1.2,4.1.2,6.1-1,2.4-.6,6.1-3.8,6.7-3.8,1.3-8.3,2.1-11.6,4.6-2.3,1.7-2.8-2.3-1.3-3.6,2-2.4,5-2.8,7.7-3.6,1.7-1.3,3.3-2.4,5-3.5,2.8-2.4.4-7.1,2.8-9.8.9-1.2,1.2-2.8,2-2.9Z
      M204.3,129.7c1.2-.3,1.2,1.1.5,1.7-.5.8.2,2-.6,2.8-3.1,2.6-1.7-4,.2-4.5Z
      M203.5,140c5,.7-1.7,6.2,1.9,7.1.9.2,2.5,1.6,2.1,2.5-.5.4-2.3-1.6-3.2-.4-.5.5-.6,1.4-1.1,1.3-1.1-.4-.5-2-.7-2.8-.2-.6-.6-1.2-.8-1.8-.3-1.1.4-5.5,1.8-5.7Z
      M208,149.7c1.3-.4,1,1.1,1.8,1.7.5.5-.5.7-.6,1.2,0,.9-.8,1.2-.9.2,0-.6,0-1.4,0-1.9-.2-.4-1.1-.9-.3-1.2Z
      M206.5,150.5c.4-.1,1.7.2.8.7-.5.2-1.7-.2-.8-.7Z
      M205,151.3c.8.7,2,1.4,3,2,.4.4.8,1.2.3,1.5-.4.1-.8-.5-1.3-.5-.7,0-1.7,1.3-2.3.3-.4-.7.5-1.1.4-1.6-.2-.3-1.1-.3-1.1-.7,0-.4.7-1,1-1Z
      M201.3,151.9c1.2,1.1-1.3,2-1.2,3.2,0,.7-.9.5-1.4.9-.7.9-1.2-.4-.6-.9.3-.2.9-.1,1.1-.5.2-1.1,1.2-2.1,2-2.8h.1Z
      M209.6,154.9c1.8.7.7,2.9.3,4.2-.2,1.4-.9,2.2-2.3,1.2-1.2-.3-.3-2.4-1.7-2.3-1.2.7-1.6-.2-1.2-1.3.5-.6,1.6-1.2,2.4-.9.9,0,1.8-1,2.5-1Z
      M198,158.7c2.7-.4,3.3,2.8,1.6,4.5-.6,1.2.1,2.4.3,3.6,0,2.5-1,5.3-2.6,7.3-4.3,2.9-12.1-1.1-10.8-6.6,1.2-1.8,3.9-2.2,5.6-3.6,2.6-1.1,3.9-3.5,5.8-5.2Z
      M212.6,165.3c2.1,0-.2.9.8,1.6.9,1-.2,3-1.3,1.7-.1-.5-.2-.9-.6-1.2-.4-.5.4-.7.5-1.2,0-.4.2-.8.5-.9Z
      M208.6,166.8c.7,0,.3.7,0,1-.6,1.3-6.7.4-5,2.1.7.6,3.6.7,2.4,2.1-1.7,1.5.5,3.2.8,4.8.3,2.1-2.2.8-2.8-.2-1.4-1.6-1.6.2-2.5,1-2.8-.6-1-6.9-.2-8.9,1.2-2.3,5-1.3,7.4-1.9Z
      M218,169.7c1.3-.1,2.2.9,2.9,2.1,1.6,3.2,4.9-1.2,7.4.4,3.7,1.4,7.3,2.8,10.3,5.5,1.5,1.2,1.5,2.8,2.3,4.5,1,1.4,4.1,4.7.2,3.5-8.7-7.1-5.2.1-13.1-3.2-3-.2-.5-3.5-2.5-4.9-1.8-2.1-6.1-1.8-7.5-4.1-.7-1.5-2.5-3.6,0-3.9Z
      M208,172c.4-.1,1.7.2.8.7-.5.2-1.7-.2-.8-.7Z
      M238.2,172.7l.4.4-.4.4-.4-.4.4-.4Z
      M210.3,173.5c.7-.2,1.5.6,1.8,1.1-.2.6-1.1.3-1.7.4-.9-.2-.7-1.2-.1-1.5Z
      M213.3,173.5c1.1,0,3.1-.2,3.4,1.2-.8.4-2.6.5-3.3-.3-.4-.3-.7-.7-.1-.9Z
      M243.5,173.5l.4.4-.4.4-.4-.4.4-.4Z
      M245,174.2l.4.4-.4.4-.4-.4.4-.4Z
      M246,175.7c1.6-.3.3,1.4,0,2-.8.3-1.1.4-1.8.8-.5,0-4,.5-3.1-.5,2.5.1,3.2-1,4.9-2.3Z
      M183.8,177.1c1.4-.4,2.7,1,4,1.1,1.8-.3,4,.2,5.7.6.5.2-.5.9,0,1.1.5.3,2.7,1,1.9,2.2-1.6.2-18.9-2.1-11.6-5Z
      M221.6,177.9c1.2,1,1.3,1.3,0,2.2-.7-.3-.6-1.9,0-2.2h0Z
      M248.8,177.9c1-.3,2.7,1.5,1.5,2.2-.4-.5-2.3-1.6-1.6-2.2h0Z
      M251.8,180.1c.4-.1,1.7.2.8.7-.5.2-1.7-.2-.8-.7Z
      M217.1,180.9l.4.4-.4.4-.4-.4.4-.4Z
      M254.8,180.9c3,2.1-1.8,1.9,0,0h0Z
      M197.4,181.6c.2.1.6.7.9.7.5.1,2.6-.3,2.4.5-.6.3-1.3.4-1.8,1-1,.4-2.7-1.6-1.5-2.2Z
      M210.5,181.7c1.6.8.7,1.9-.7,2.2-.7.3-4.3,3.4-4.5,1.8,1.1-2,4.2-1.9,5-4h.1Z
      M253.3,181.9l.4.4-.4.4-.4-.4.4-.4Z
      M201.9,182.4c.8.2,3.2-.5,3.4.5-.3.4-5,.5-3.4-.5Z
      M257.8,183.1l.4.4-.4.4-.4-.4.4-.4Z
      M201.2,183.8c.5.4.5.8,1.4.7.2,0,.4.2.5.4-.7,1-3.3.1-1.9-1.1h0Z
      M256.3,183.8c.9-.3,1.7,1,.7,1.5-.3-.3-1.6-1.1-.7-1.5Z
      M258.6,185.3l.4.4-.4.4-.4-.4.4-.4Z
      M219.1,186.8c1.8,0,5.3.3,5.1,2.4-1.1,3,3.9,6.9,6,5.7,1.5-1.8.6-4.6,1.5-6.6,1.5-3.9,5.5,4.8,6,6.4.3,2.9,2.6,4.4,4.3,6.4,8.4,11.1,6.4,16.6,0,27.9-2.6,2.8-7,2.7-10.3,1.4-2.5-1.1-3.2-5.2-6.1-4.9-.4-4.2-2.3-1.5-4.6-4.4-7.3-7-18.6,6.8-25.4,1.6,0-12.2-9.9-18.4,6.8-24.1,3.5-2.5,6.3-9.4,11.3-7.4,1.6.3,1.7-1.7,3-2.6.8-.8,1.7-1.8,2.6-1.9Z
      M267.7,194.2c2-.7.8,5,.3,2.1-.3-.7-1.4-1.5-.3-2.1Z
      M263.9,201.6c.3.4.8.8,1.5.8.6.4,1.7,1.4.9,2.1-.3.2-.6-.5-.9-.6-1,0-2.6-1.4-1.5-2.4h0Z
      M274.4,223.3c2.5,1.2,3.9,4.8,6.1,6.3,4.3-.5,0,3.3-.7,4.9-.4.8-1,1.5-1.9,1.3-1-.3-.4-1.6-1-2.5-.2-.3-.5-.7-.7-1-.6-1.2.9-2.3.6-3.5,0-1.9-3-4.1-2.4-5.6Z
      M274,233.3c2.9.6,2.5,4,1,5.8-.7,1.3-2.5,1.5-3.1,2.9-.6,1.9-2.8,3.5-4.5,3.7-.5-1.1-2.1-2.2-1.4-3.6,3.6-3.3,6-3.8,8-8.8Z
    `,
    // Asia & Oceania: x >= 290
    asia: `
      M363.3,37.2c8.2-1.1,10.4,4,14.5,3.6,1.6-.8,4.6,1,5.5,1.4,1.2-4,3-.6,4.2,1.4.9,1.3,2,2.2,3.2,2.6,6.1,2.2-2.2,4.4-4.5,3.3-3.3.6,5.7,4.2,7.2,3.4,2.9.3,2.6-6.6,5.7-3.6.7,1-1.7,4.6.7,4.2,4.5-4.1-.3-4.5-.3-7.7,1-2.1.5-5.7,2-7.2,1.3-.9,5.2-.8,5,1.2-1.7,2.3-6.2,2.2-1.6,5.6,1.6,1.1,1.1,3.4,2.4,4.8.9,1.2,2.3-.2,3.2.3.4.4.5,2.3,1.1,2.9,1.7,1.1,3-1.8,3.2-3.2.3-3.9-8.2-4.2-5.6-9,2.8-4.5,9-2,13.4-2.7,4.3.7,7.4,4.5,11.5,6.2,2.3.8,6,2.4,5.4,5.3.2,3.3,6.8,2.9,8.1,5,.3,1.4-1.4,3.1-2.8,3.2-1.1.2-3.2-1.2-4.1-1.1-2,1.1,7,5.1-1.8,5.1-.1.5,1.4,1.3,1.7,1.9.3,1.3-2.9,1.1-4.5.8-2.2-.3-3.8-2.6-5.8-2.8-1.3-.1-5.4.9-4-1.8,1-1.5,3.8-.7,4.7-2.1,2.5-4.5-1.2-9-5.2-10.6-.9-.3-1.8-.5-2.7-.4-.9,0-.1,1.1-.6,1.3-2,0-3.4-.4-2.2,2.7,1.8,5.7-3.9,4.3-3.6,7.5.3,1.1,2.5,1.8,2.3,2.9-4.5.3-5.4,3-5-3.1,0-.4-.3-.4-.6,0-1.5,1.7-3.9,2.5-5.3,4.3-1.6,2.3-5.7,4-5.7,7.3,2.3,6.9,15.9,6.4,17.7,13.1,1.9,4.5,3,1.3,3.6-1.9,4.8-7.1-.4-6.9,1.6-13.9,1.4-6,11.7-1.7,12.5,3,1.8,2.7,3.8.5,5.4-.9,3.2.4,3.9,7.7,6.9,9.3,14,7.4-4.2,8.4-3.7,11.2-.4,1-2.7-.8-4.2-.7-1.2-.1-4.1,1.1-3.9,2.2,2.5-1.1,5.2-3,5.7,1.9.5,1.5,2,2.5,2.5,3.6.9,2.4-5.9,5.1-4.1,1-6,2.3-9.7,7.6-14.3,11.9-2.1,1-.2,3-1.3,5-4.6,6.2-7.7,4.2-5.4,13.4-1,6.2-3.4-5.7-8.3-4.8-2.1-.6-3.7.9-5.5,1.3-2.4-.2-5.4-1.1-7.5.8-4.7,3.9-3.5,18.3,4.7,16,2.4-.7,3.6-4.9,6.4-4,2.7,2.7-3.7,8.2,2.6,8.6,5.8.4,1.3,7.2,5.4,9.5,10.8,2.9,5.8-.2,13.1-2.8,4.1-.9,7.9,2.1,12.1,1.7,3.6.3,6,3.8,9.3,5.4,2.9,1.4,6.7,1.2,8.3,4.5,1.7,3.8,2.4,6,6.9,7.6,4.7,3.4,19,3.6,15.6,12.3-6.6,7.3-4.4,7.8-6.8,15.9-3.2,8.3-6.2,5.3-11.4,9.9-1.5,2.1-1.1,5.1-2.6,7.2-1.4,1.9-3.2,3-4.3,5.3-1.2,2.7-3.9,2.4-6.3,2.6-.5.4.8,2.4.3,3.9-.7,2.2-3.9,2.5-5.4,3.6-1.6,1.7-4.1,3.1-4.4,5.6-.2,2.5-3.4,4.6-3.4,7,2.2,4.7-5.1,7.8-2.1,12.4,2.5,2.7,4.5,3.7-.7,4-12-1.9-9.3-12.5-6.6-20.9-.3-7.7,1.9-14.6,3-22.1-.1-8.6,5.9-20.1-4.7-24.4-3.4-3.2-2.8-8-6.2-11.5-3.8-3.5-2.3-9.3-.7-13.6,1.9-2.7,4-5.7,2.4-9.1-1.2-3.1-3-1.3-5.1-1.7-2.9-1-5.2-3.3-6.9-6-2.7-2.6-6.6-4-9.9-5.8-7.7-.6-15.7-3.3-17.4-11.7-3.4-4.3-6.7-9.2-10.3-13.1-.9,0,0,1.5.2,2,.7,1,7.7,13.8,3.1,8.6-3.8-4.2-5.3-9.4-8.9-13.8-15-10.7-3.3-22.2-13.1-29.8-1.5-5.1-4.9-9.2-9.6-11.8-3.8-4.6-8-7.7-14-8.1-1.6-.5-3-1.7-4.7-1-2.4,1.6-7.2,4.5-4.6-1-4.7,2.9-7.8,10.5-14.3,11.6-1.8.2-.6-.8,1-1.7,2.6-1.3,5.9-5,.9-5.2-3.3-.5-10.4-5.1-6-8.2,9.1-3.9-1.5-2.3-3.8-4.8-.9-1,0-2.1,1.5-2.6.9-.7,5.7,1.3,3.9-.9-2.7-2.1-6.1-2.9-.9-5.4,7.9-8,20.4-2.2,30.3-2,8.2,2.4,11.3,1.2,19-1.3,1.5-.4,2.7,1.1,4.1,1.6,4.7.6,9.3,1.8,13.9,3.1.9.2,1.2.9,1.6,1.6,1.6,1.3,4.8-.1,6.6,1.6,1.3,1,1.2-2.3.4-2.8-.7-.5-1.9-.3-2.8-.1-1.9.4-8.1-1-7-3.3.1-.4,1.2-.7.7-1-2.2-.6-4-2-4.4-4.1-8.8,5.7-9.2-4.6-4.7-5.5Z
      M306.1,79.3c1.8,1.9-3,2.1,0,0h0Z
      M301.6,82.3l.4.4-.4.4-.4-.4.4-.4Z
      M311.4,135.6l.4.4-.4.4-.4-.4.4-.4Z
      M317.5,139.3c.5.3.5,1.2,0,1.5-.6-.2-.5-1.2,0-1.5h0Z
      M417.7,134.2c2.8-.9,5.3,1,7.8,2.1,1.4,1.1,6.6,2.7,1.8,3.4-.7.2-1.5.4-2-.2-1.8-2.2-5.2-4.6-8.1-4-2.4,1.1-1.3-1,.5-1.3Z
      M433,139.5c1.2-.4,2.3.5,3.3.9,3.7,1.3-1.9,2.2-3.3,1.9-1-.2-3.3.5-3.6-.7,0-.3.3-.6.7-.6,1.9.9,1.4-.9,2.9-1.5Z
      M424.6,140.9c.5.9,1.7.6,2.4.8.5.4-.8,1.4-1.3,1.4-.9,0-2.3-1.7-1.1-2.2Z
      M440.5,141.6c.8-.2,1.6.7.8,1.4-.9.7-1.9-.8-.8-1.4Z
      M429.1,254.3l-.4.4.4.4.4-.4-.4-.4Z
    `
  };

  const regions = [
    { id: 'africa', name: 'AFRICA & EUROPE', x: 260, y: 160, path: mapData.africa },
    { id: 'asia', name: 'ASIA & OCEANIA', x: 420, y: 140, path: mapData.asia },
    { id: 'americas', name: 'AMERICAS', x: 100, y: 140, path: mapData.americas }
  ];

  const handleRegionClick = (id: string) => {
    if (activeRegion === id) {
      setIsZoomed(!isZoomed);
    } else {
      setActiveRegion(id);
      setIsZoomed(true);
    }
  };

  const getTransform = () => {
    if (!isZoomed) return 'translate(0, 0) scale(1)';
    const region = regions.find(r => r.id === activeRegion);
    if (!region) return 'translate(0, 0) scale(1)';
    const scale = 2.0;
    const tx = 265 - region.x * scale;
    const ty = 140 - region.y * scale;
    return `translate(${tx}px, ${ty}px) scale(${scale})`;
  };

  return (
    <div style={{ 
      position: 'relative', width: '100%', height: '240px', background: '#f1f5f9', borderRadius: '28px', overflow: 'hidden', border: '1px solid #cbd5e1', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)'
    }}>
      <svg viewBox="0 0 530 275" style={{ width: '100%', height: '100%', transition: 'all 0.8s cubic-bezier(0.2, 1, 0.3, 1)' }}>
        <g style={{ transform: getTransform(), transition: 'transform 0.8s cubic-bezier(0.2, 1, 0.3, 1)', transformOrigin: '0 0' }}>
          <defs>
            <pattern id="detailedGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="800" height="400" fill="url(#detailedGrid)" />
          {regions.map((r) => (
            <g key={r.id} onClick={() => handleRegionClick(r.id)} style={{ cursor: 'pointer' }}>
              <path d={r.path} fill={activeRegion === r.id ? color : '#94a3b8'} fillOpacity={activeRegion === r.id ? 0.4 : 0.15} stroke={activeRegion === r.id ? color : '#94a3b8'} strokeWidth={activeRegion === r.id ? 1 : 0.5} strokeLinejoin="round" style={{ transition: 'all 0.4s ease' }} />
              {isZoomed && activeRegion === r.id && <path d={r.path} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.2" strokeDasharray="2,2" />}
              <circle cx={r.x} cy={r.y} r={activeRegion === r.id ? 4 : 2} fill={activeRegion === r.id ? color : '#94a3b8'} style={{ transition: 'all 0.4s ease' }} />
              {activeRegion === r.id && (
                <circle cx={r.x} cy={r.y} r={10} fill="none" stroke={color} strokeWidth="0.5">
                  <animate attributeName="r" from="4" to="20" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="1" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          ))}
        </g>
      </svg>
      <div style={{ position: 'absolute', bottom: '16px', left: '16px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', padding: '10px 18px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: color }}></div>
        <span style={{ fontSize: '12px', fontWeight: '900', color: '#1a1a1a', letterSpacing: '1px' }}>{regions.find(r => r.id === activeRegion)?.name}</span>
      </div>
      <button onClick={() => setIsZoomed(!isZoomed)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(255,255,255,0.9)', border: '1px solid #e2e8f0', width: '40px', height: '40px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', boxShadow: '0 10px 25px rgba(0,0,0,0.08)', cursor: 'pointer' }}>
        <Maximize2 size={20} style={{ transform: isZoomed ? 'rotate(180deg)' : 'none', transition: 'transform 0.4s' }} />
      </button>
    </div>
  );
};

const CoffeeDetailModal = ({ coffee, onClose, accentColor, originRect }: { coffee: Coffee, onClose: () => void, accentColor: string, originRect: DOMRect | null }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Trigger expansion after initial render
    const timer = setTimeout(() => {
      setIsExpanded(true);
    }, 10);
    return () => clearTimeout(timer);
  }, []);

  // Determine initial styles based on origin rect
  const initialStyle: React.CSSProperties = originRect ? {
    top: originRect.top,
    left: originRect.left,
    width: originRect.width,
    height: originRect.height,
    borderRadius: '28px',
  } : {
    top: '100%',
    left: 0,
    width: '100%',
    height: '100%',
    borderRadius: '28px 28px 0 0',
  };

  const finalStyle: React.CSSProperties = {
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    borderRadius: '0px',
  };

  const currentStyle = isExpanded ? finalStyle : initialStyle;

  return (
    <div style={{
      position: 'fixed',
      background: 'white',
      zIndex: 1000,
      overflowY: isExpanded ? 'auto' : 'hidden', // Prevent scroll during animation
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)', // Smooth expansion
      boxShadow: '0 0 40px rgba(0,0,0,0.2)',
      ...currentStyle
    }}>
      {/* Content wrapper with fade-in to prevent layout jump ugliness */}
      <div style={{ 
        opacity: isExpanded ? 1 : 0, 
        transition: 'opacity 0.3s ease 0.2s',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100%'
      }}>
        <div style={{ position: 'sticky', top: 0, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 10, borderBottom: '1px solid #f1f5f9' }}>
          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={20} color="#1a1a1a" />
          </button>
          <span style={{ fontSize: '12px', fontWeight: '900', letterSpacing: '4px', color: '#64748b' }}>ORIGIN EXPLORER</span>
          <div style={{ width: '40px' }} />
        </div>

        <div style={{ padding: '32px 20px 80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px' }}>
               <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: `${accentColor}15`, borderRadius: '32px', transform: 'rotate(-5deg)' }}></div>
               <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: `${accentColor}10`, borderRadius: '32px', transform: 'rotate(5deg)' }}></div>
               <div style={{ position: 'relative', width: '100%', height: '100%', background: 'white', borderRadius: '32px', border: `2px solid ${accentColor}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                 {coffee.flag}
               </div>
            </div>
            <h2 style={{ fontSize: '26px', fontWeight: '900', margin: '0 0 4px', color: '#1a1a1a' }}>{coffee.name}</h2>
            <p style={{ fontSize: '14px', color: '#64748b', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <MapPin size={14} color={accentColor} /> {coffee.origin}
            </p>
          </div>

          <section style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Globe size={18} color={accentColor} />
              <h3 style={{ fontSize: '16px', fontWeight: '900', margin: 0, letterSpacing: '0.5px' }}>Nation & Region Story</h3>
            </div>
            <SimpleMap region={coffee.mapRegion} color={accentColor} />
            <div style={{ marginTop: '16px', padding: '24px', background: '#f8fafc', borderRadius: '24px', border: '1px solid #f1f5f9', position: 'relative' }}>
              <p style={{ fontSize: '14px', fontWeight: '900', color: accentColor, marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>{coffee.region}</p>
              <p style={{ fontSize: '15px', color: '#334155', lineHeight: 1.8, margin: 0 }}>{coffee.description}</p>
            </div>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Sparkles size={18} color={accentColor} />
              <h3 style={{ fontSize: '16px', fontWeight: '900', margin: 0, letterSpacing: '0.5px' }}>Detailed Tasting Notes</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {coffee.tastingNotes.map(note => (
                <div key={note} style={{ background: 'white', border: `2px solid ${accentColor}15`, padding: '16px', borderRadius: '20px', fontSize: '14px', fontWeight: '800', color: '#1a1a1a', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>{note}</div>
              ))}
            </div>
          </section>

          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Info size={18} color={accentColor} />
              <h3 style={{ fontSize: '16px', fontWeight: '900', margin: 0, letterSpacing: '0.5px' }}>Master Brewer's Guide</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
              <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '24px', textAlign: 'center' }}>
                <Thermometer size={24} color={accentColor} style={{ marginBottom: '10px' }} />
                <div style={{ fontSize: '10px', fontWeight: '800', color: '#94a3b8', letterSpacing: '1px' }}>WATER TEMP</div>
                <div style={{ fontSize: '18px', fontWeight: '900', color: '#1a1a1a' }}>{coffee.brewTemp}</div>
              </div>
              <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '24px', textAlign: 'center' }}>
                <Timer size={24} color={accentColor} style={{ marginBottom: '10px' }} />
                <div style={{ fontSize: '10px', fontWeight: '800', color: '#94a3b8', letterSpacing: '1px' }}>BREW TIME</div>
                <div style={{ fontSize: '18px', fontWeight: '900', color: '#1a1a1a' }}>{coffee.brewTime}</div>
              </div>
            </div>
            <div style={{ background: `linear-gradient(135deg, ${accentColor}10 0%, transparent 100%)`, padding: '24px', borderRadius: '28px', border: `1px solid ${accentColor}22` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                 <CoffeeIcon size={20} color={accentColor} />
                 <span style={{ fontSize: '12px', fontWeight: '900', color: accentColor, letterSpacing: '1px' }}>METHOD RECOMMENDATION</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {coffee.brewingMethods.map(method => (
                  <span key={method} style={{ background: 'white', padding: '6px 14px', borderRadius: '12px', fontSize: '13px', fontWeight: '800', color: '#1a1a1a', border: '1px solid #f1f5f9' }}>{method}</span>
                ))}
              </div>
              <p style={{ marginTop: '16px', fontSize: '14px', color: '#475569', lineHeight: 1.6, fontWeight: '500' }}>
                この豆は、{coffee.process}精製の特性上、適切な温度管理が鍵となります。{coffee.roast}ならではの豊かな香気成分を逃さないよう、丁寧なドリップを。
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const RoastSlider = ({ value, onChange }: { value: [number, number], onChange: (val: [number, number]) => void }) => {
  const min = 1;
  const max = 10;
  
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.min(Number(e.target.value), value[1] - 0.5);
    onChange([val, value[1]]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(Number(e.target.value), value[0] + 0.5);
    onChange([value[0], val]);
  };

  return (
    <div style={{ margin: '12px 0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Filter size={14} color="#64748b" />
          <span style={{ fontSize: '11px', fontWeight: '900', color: '#64748b', letterSpacing: '0.5px' }}>ROAST SPECTRUM</span>
        </div>
        <span style={{ fontSize: '11px', fontWeight: '900', color: '#1a1a1a', background: '#f1f5f9', padding: '4px 8px', borderRadius: '8px' }}>
          Lv {value[0].toFixed(1)} — {value[1].toFixed(1)}
        </span>
      </div>
      
      <div style={{ position: 'relative', height: '36px', display: 'flex', alignItems: 'center' }}>
        {/* Track with Roast Gradient */}
        <div style={{ 
          position: 'absolute', width: '100%', height: '10px', borderRadius: '5px', 
          background: 'linear-gradient(90deg, #FDE68A 0%, #d4a373 50%, #451A03 100%)',
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)'
        }} />
        
        {/* Selection Range Overlay */}
        <div style={{ 
          position: 'absolute', 
          left: `${((value[0] - min) / (max - min)) * 100}%`,
          width: `${((value[1] - value[0]) / (max - min)) * 100}%`,
          height: '10px', 
          background: 'rgba(255,255,255,0.3)', 
          borderRadius: '5px',
          zIndex: 1,
          border: '1px solid rgba(255,255,255,0.5)'
        }} />

        <input 
          type="range" min={min} max={max} step="0.5" value={value[0]} onChange={handleMinChange}
          className="roast-range-input"
          style={{ position: 'absolute', width: '100%', pointerEvents: 'none', appearance: 'none', background: 'none', zIndex: 3 }} 
        />
        <input 
          type="range" min={min} max={max} step="0.5" value={value[1]} onChange={handleMaxChange}
          className="roast-range-input"
          style={{ position: 'absolute', width: '100%', pointerEvents: 'none', appearance: 'none', background: 'none', zIndex: 4 }} 
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 4px', marginTop: '6px' }}>
        <span style={{ fontSize: '9px', fontWeight: '900', color: '#94a3b8' }}>LIGHT</span>
        <span style={{ fontSize: '9px', fontWeight: '900', color: '#94a3b8' }}>MEDIUM</span>
        <span style={{ fontSize: '9px', fontWeight: '900', color: '#94a3b8' }}>DARK</span>
      </div>

      <style>{`
        .roast-range-input::-webkit-slider-thumb {
          pointer-events: auto;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          border: 3px solid #1a1a1a;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
          cursor: grab;
          transition: transform 0.1s;
        }
        .roast-range-input::-webkit-slider-thumb:active {
          transform: scale(1.1);
          cursor: grabbing;
        }
      `}</style>
    </div>
  );
};

const ResultScreen: React.FC<ResultScreenProps> = ({ userScores, spectrumScores, recommendedCoffees, allMatches, onRestart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roastRange, setRoastRange] = useState<[number, number]>([1, 10]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedCoffee, setSelectedCoffee] = useState<Coffee | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'loved' | 'disliked'>>({});

  useEffect(() => {
    const savedFeedback = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (savedFeedback) {
      try {
        setFeedbackMap(JSON.parse(savedFeedback));
      } catch (e) {
        console.error("Failed to parse feedback data");
      }
    }
  }, []);

  const handleFeedback = (id: string, type: 'loved' | 'disliked', e: React.MouseEvent) => {
    e.stopPropagation();
    const current = feedbackMap[id];
    const nextFeedback = { ...feedbackMap };
    if (current === type) {
      delete nextFeedback[id];
    } else {
      nextFeedback[id] = type;
    }
    setFeedbackMap(nextFeedback);
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(nextFeedback));
  };

  const handleCoffeeClick = (coffee: Coffee, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOriginRect(rect);
    setSelectedCoffee(coffee);
  };

  const personalityType = getPersonalityType(userScores, spectrumScores);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    allMatches.forEach(c => c.tags.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, [allMatches]);

  const summaries = useMemo(() => {
    const topFlavors = Object.entries(userScores).sort(([, a], [, b]) => (Number(b) || 0) - (Number(a) || 0)).slice(0, 3);
    const labels: Record<string, { label: string; color: string }> = {
      acidCitric: { label: '明るい酸味', color: FLAVOR_COLORS.acidCitric },
      acidStone: { label: 'フルーティー', color: FLAVOR_COLORS.acidStone },
      acidTropical: { label: '南国の香り', color: FLAVOR_COLORS.acidTropical },
      bitterness: { label: '心地よい苦味', color: FLAVOR_COLORS.bitterness },
      sweetChoco: { label: '濃厚な甘み', color: FLAVOR_COLORS.sweetChoco },
      sweetNutty: { label: 'ナッツの香ばしさ', color: FLAVOR_COLORS.sweetNutty },
      ferment: { label: '個性的な香り', color: FLAVOR_COLORS.ferment },
      cleanliness: { label: '透明感', color: FLAVOR_COLORS.cleanliness },
      body: { label: '重厚なコク', color: FLAVOR_COLORS.body },
      vegetal: { label: '爽やかなハーブ', color: FLAVOR_COLORS.vegetal }
    };
    return topFlavors.map(([key]) => labels[key] || { label: key, color: '#333' });
  }, [userScores]);

  const filteredCoffees = useMemo(() => {
    let list = allMatches.filter(coffee => {
      const matchesSearch = coffee.name.toLowerCase().includes(searchTerm.toLowerCase()) || coffee.origin.toLowerCase().includes(searchTerm.toLowerCase()) || coffee.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesRoast = coffee.roastLevel >= roastRange[0] && coffee.roastLevel <= roastRange[1];
      const matchesTag = !selectedTag || coffee.tags.includes(selectedTag);
      return matchesSearch && matchesRoast && matchesTag;
    });
    const isSearching = !!(searchTerm || roastRange[0] > 1 || roastRange[1] < 10 || selectedTag);
    if (!isSearching && !showAll) return list.slice(0, 3);
    return list;
  }, [allMatches, searchTerm, roastRange, selectedTag, showAll]);

  const color1 = summaries[0]?.color || '#3e2723';
  const color2 = summaries[1]?.color || '#d4a373';
  const color3 = summaries[2]?.color || color1;

  const radarData = [
    { name: '柑橘', value: userScores.acidCitric || 0, fillColor: FLAVOR_COLORS.acidCitric },
    { name: '果実', value: userScores.acidStone || 0, fillColor: FLAVOR_COLORS.acidStone },
    { name: '南国', value: userScores.acidTropical || 0, fillColor: FLAVOR_COLORS.acidTropical },
    { name: '苦味', value: userScores.bitterness || 0, fillColor: FLAVOR_COLORS.bitterness },
    { name: '甘み', value: userScores.sweetChoco || 0, fillColor: FLAVOR_COLORS.sweetChoco },
    { name: 'コク', value: userScores.body || 0, fillColor: FLAVOR_COLORS.body },
    { name: '透明感', value: userScores.cleanliness || 0, fillColor: FLAVOR_COLORS.cleanliness }
  ];

  const isSearching = !!(searchTerm || roastRange[0] > 1 || roastRange[1] < 10 || selectedTag);

  return (
    <div style={{ minHeight: '100vh', background: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
      {selectedCoffee && <CoffeeDetailModal coffee={selectedCoffee} onClose={() => setSelectedCoffee(null)} accentColor={color1} originRect={originRect} />}

      <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', padding: '12px', overflow: 'hidden', background: 'radial-gradient(circle at 50% -20%, #fef3c7 0%, #ffffff 60%)' }}>
        <header style={{ textAlign: 'center', marginBottom: '8px', opacity: 0.6 }}><span style={{ fontSize: '10px', fontWeight: '900', color: '#1a1a1a', letterSpacing: '4px' }}>COMPASS RESULT</span></header>
        <div style={{ background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`, borderRadius: '28px', padding: '24px', color: (userScores.acidCitric || 0) > 7 ? '#1a1a1a' : '#FFFFFF', boxShadow: `0 20px 40px ${color1}22`, marginBottom: '12px', position: 'relative' }}>
          <Sparkles size={40} style={{ position: 'absolute', right: '0', top: '0', opacity: 0.15 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}><Award size={16} /><span style={{ fontSize: '11px', fontWeight: '800', opacity: 0.8, letterSpacing: '1px' }}>YOUR PERSPECTIVE</span></div>
          <h2 style={{ fontSize: '22px', fontWeight: '900', margin: '0 0 16px 0', lineHeight: 1.3 }}>{personalityType}</h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {summaries.map(s => (<span key={s.label} style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', padding: '6px 14px', borderRadius: '100px', fontSize: '12px', fontWeight: '800', border: '1px solid rgba(255,255,255,0.2)' }}>{s.label}</span>))}
          </div>
        </div>

        <div style={{ flex: 1, background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(20px)', borderRadius: '28px', padding: '20px 16px', boxShadow: '0 8px 30px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 0, border: '1px solid rgba(255,255,255,0.8)' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}><span style={{ fontSize: '11px', fontWeight: '900', color: '#1a1a1a', opacity: 0.6 }}>OPTIMAL ROAST</span><span style={{ fontSize: '16px', fontWeight: '900', color: '#1a1a1a' }}>Level {spectrumScores.roast.toFixed(1)}</span></div>
            <div style={{ height: '10px', background: '#f3f4f6', borderRadius: '100px', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, width: '100%', height: '100%', background: 'linear-gradient(90deg, #FDE68A 0%, #451A03 100%)', borderRadius: '100px', opacity: 0.4 }} />
              <div style={{ position: 'absolute', left: `${(spectrumScores.roast / 10) * 100}%`, top: '50%', width: '24px', height: '24px', background: 'white', border: '5px solid #1a1a1a', borderRadius: '50%', transform: 'translate(-50%, -50%)', boxShadow: '0 4px 15px rgba(0,0,0,0.2)', zIndex: 2 }} />
            </div>
          </div>
          <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                <PolarGrid stroke="#e5e7eb" strokeWidth={1} />
                <PolarAngleAxis dataKey="name" tick={({ x, y, payload }) => (
                  <text x={x} y={y} dy={y < 150 ? -12 : 18} textAnchor="middle" style={{ fill: radarData.find(d => d.name === payload.value)?.fillColor, fontSize: '13px', fontWeight: '900' }}>{payload.value}</text>
                )} />
                <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
                <Radar name="Flavor" dataKey="value" stroke="#1a1a1a" strokeWidth={3} fill="url(#flavorGradient)" fillOpacity={0.8} />
                <defs><linearGradient id="flavorGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={color1} /><stop offset="50%" stopColor={color2} /><stop offset="100%" stopColor={color3} /></linearGradient></defs>
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.4 }}><span style={{ fontSize: '10px', color: '#1a1a1a', fontWeight: '900', letterSpacing: '1px' }}>SCROLL TO EXPLORE ALL BEANS</span><ChevronDown size={18} className="animate-bounce" /></div>
        </div>
      </div>

      <div id="explorer" style={{ padding: '48px 16px 80px', background: '#FFFFFF' }}>
        <h3 style={{ fontSize: '22px', fontWeight: '900', marginBottom: '28px', textAlign: 'center', color: '#1a1a1a' }}>
          {isSearching ? 'Search Results' : (showAll ? 'Complete Bean Catalog' : 'Top Recommendations')}
        </h3>

        <div style={{ marginBottom: '32px' }}>
          <div style={{ position: 'relative', marginBottom: '20px' }}>
            <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="text" placeholder="Search origin, flavor or process..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', padding: '18px 18px 18px 52px', borderRadius: '20px', border: '1px solid #f1f5f9', background: '#f8fafc', fontSize: '15px', fontWeight: '600', outline: 'none', color: '#1a1a1a' }} />
            {searchTerm && <X size={20} color="#94a3b8" onClick={() => setSearchTerm('')} style={{ position: 'absolute', right: '18px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} />}
          </div>
          
          {/* Roast Filter Slider */}
          <RoastSlider value={roastRange} onChange={setRoastRange} />

          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginTop: '8px', scrollbarWidth: 'none' }}>
            {allTags.map(tag => (<button key={tag} onClick={() => setSelectedTag(selectedTag === tag ? null : tag)} style={{ whiteSpace: 'nowrap', padding: '8px 16px', borderRadius: '14px', fontSize: '11px', fontWeight: '800', background: selectedTag === tag ? `${color1}20` : '#f8fafc', color: selectedTag === tag ? color1 : '#94a3b8', border: 'none' }}>{tag}</button>))}
          </div>
        </div>
        
        {filteredCoffees.length > 0 ? (
          filteredCoffees.map((coffee, idx) => {
            const isBestMatch = !isSearching && idx === 0 && !showAll;
            const matchPercent = Math.min(99, Math.max(60, Math.round((coffee.similarity || 0) / 2)));
            const feedback = feedbackMap[coffee.id];

            return (
              <div key={coffee.id} onClick={(e) => handleCoffeeClick(coffee, e)} style={{ background: 'white', borderRadius: '28px', padding: '28px', marginBottom: '24px', boxShadow: isBestMatch ? `0 20px 40px ${color1}15` : '0 10px 30px rgba(0,0,0,0.03)', border: isBestMatch ? `2px solid ${color1}` : '1px solid #f3f4f6', position: 'relative', cursor: 'pointer', transition: 'transform 0.2s' }}>
                {isBestMatch && <div style={{ position: 'absolute', top: '-14px', left: '24px', background: color1, color: (userScores.acidCitric || 0) > 7 ? '#1a1a1a' : 'white', padding: '6px 16px', fontSize: '11px', fontWeight: '900', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>MATCH RANKING #1</div>}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                  <div style={{ flex: 1 }}><h4 style={{ fontSize: '20px', fontWeight: '900', color: '#1a1a1a', marginBottom: '4px' }}>{coffee.flag} {coffee.name}</h4><p style={{ fontSize: '13px', color: '#64748b', fontWeight: '700' }}>{coffee.origin}</p></div>
                  <div style={{ textAlign: 'right' }}><div style={{ fontSize: '28px', fontWeight: '900', color: '#1a1a1a', lineHeight: 1 }}>{matchPercent}%</div><div style={{ fontSize: '10px', color: color1, fontWeight: '900', letterSpacing: '1px' }}>COMPATIBILITY</div></div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>{coffee.tags.map(tag => (<span key={tag} style={{ background: '#f8fafc', color: '#475569', padding: '8px 14px', borderRadius: '12px', fontSize: '11px', fontWeight: '800' }}>{tag}</span>))}</div>
                
                {/* Feedback Row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px dashed #f1f5f9' }}>
                   <span style={{ fontSize: '11px', fontWeight: '900', color: '#94a3b8', letterSpacing: '0.5px' }}>TRIED THIS?</span>
                   <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={(e) => handleFeedback(coffee.id, 'loved', e)}
                        style={{ 
                          background: feedback === 'loved' ? `${color1}15` : '#f8fafc', 
                          border: feedback === 'loved' ? `1px solid ${color1}` : '1px solid transparent',
                          padding: '6px 12px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px',
                          color: feedback === 'loved' ? color1 : '#94a3b8', fontSize: '10px', fontWeight: '900', transition: 'all 0.2s'
                        }}
                      >
                        <ThumbsUp size={12} fill={feedback === 'loved' ? color1 : 'none'} /> Loved it!
                      </button>
                      <button 
                        onClick={(e) => handleFeedback(coffee.id, 'disliked', e)}
                        style={{ 
                          background: feedback === 'disliked' ? '#fee2e2' : '#f8fafc', 
                          border: feedback === 'disliked' ? '1px solid #ef4444' : '1px solid transparent',
                          padding: '6px 12px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px',
                          color: feedback === 'disliked' ? '#b91c1c' : '#94a3b8', fontSize: '10px', fontWeight: '900', transition: 'all 0.2s'
                        }}
                      >
                        <ThumbsDown size={12} fill={feedback === 'disliked' ? '#ef4444' : 'none'} /> Not for me
                      </button>
                   </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #f1f5f9', paddingTop: '18px', fontSize: '12px', fontWeight: '800', color: '#94a3b8' }}><span>焙煎: {coffee.roast}</span><span>精製: {coffee.process}</span></div>
              </div>
            );
          })
        ) : (<div style={{ textAlign: 'center', padding: '80px 20px', color: '#94a3b8' }}><p style={{ fontWeight: '900', fontSize: '18px' }}>No matches found</p><p style={{ fontSize: '13px' }}>Try different filters</p></div>)}

        {!isSearching && (
          <button onClick={() => { setShowAll(!showAll); if (!showAll) setTimeout(() => document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' }), 100); }} style={{ width: '100%', background: 'none', border: `2px solid #f1f5f9`, color: '#64748b', padding: '20px', borderRadius: '24px', fontSize: '15px', fontWeight: '900', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'all 0.2s' }}>
            {showAll ? (<>おすすめのみ表示する <ChevronUp size={20} /></>) : (<>すべての豆を見る ({allMatches.length}) <ChevronDown size={20} /></>)}
          </button>
        )}

        <button onClick={onRestart} style={{ width: '100%', background: '#1a1a1a', border: 'none', color: 'white', padding: '22px', borderRadius: '24px', fontSize: '17px', fontWeight: '900', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}><RotateCcw size={20} />もう一度診断する</button>
      </div>

      <style>{`
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(6px); } } 
        .animate-bounce { animation: bounce 2s infinite; } 
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default ResultScreen;
