import {
  ArrowLeftRight, Receipt, Ruler, ShieldCheck, LineChart, Cpu, Hourglass,
  Sparkles, KeyRound, TrendingUp, Copy, Check, X, Search, Star,
  Sun, Moon, Download, RotateCcw, ChevronDown, ChevronRight, AlertCircle,
  CheckCircle2, Info, Bitcoin, Command, ArrowRight, ExternalLink,
} from 'lucide-react'

const ICONS = {
  ArrowLeftRight, Receipt, Ruler, ShieldCheck, LineChart, Cpu, Hourglass,
  Sparkles, KeyRound, TrendingUp, Copy, Check, X, Search, Star,
  Sun, Moon, Download, RotateCcw, ChevronDown, ChevronRight, AlertCircle,
  CheckCircle2, Info, Bitcoin, Command, ArrowRight, ExternalLink,
}

/** Resolves a registry icon-name string ("ArrowLeftRight") to its component. */
export function Icon({ name, ...props }) {
  const Cmp = ICONS[name] ?? Info
  return <Cmp {...props} />
}
