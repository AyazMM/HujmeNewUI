/* eslint-disable react-refresh/only-export-components */
/**
 * Shared Phosphor Icons wrapper and icon map.
 * All icons use Regular weight by default.
 */
import {
  MagnifyingGlass, Funnel, MapPin, CalendarBlank, Clock, Star, Heart,
  CaretLeft, CaretRight, CaretDown, X, Buildings, Airplane, Users, Check,
  SealCheck, SortAscending, Bed, ArrowLeft, List, ChartBar, ArrowsDownUp, Eye,
  XCircle, Images, ShieldCheck, ChatCircle, Hamburger, Bus, MapTrifold, Sun,
  Path, Coffee, AirplaneTakeoff, AirplaneLanding, Drop, CurrencyCircleDollar,
  Stethoscope, Suitcase, Elevator, TShirt, Headset, Broom, FirstAid,
  CookingPot, Gift, IdentificationCard, Tent, Wheelchair,
  ArrowRight, Scales, Tag, BookOpenText, PlayCircle, Newspaper, ArrowUpRight,
  InstagramLogo, FacebookLogo, TwitterLogo, YoutubeLogo, LinkedinLogo,
  WhatsappLogo, Envelope, Phone, NavigationArrow, PaperPlaneTilt,
  // Agent-specific icons
  Package, BookOpen, FileText, User, Bank, Gear, Image, SignOut, Plus,
  PencilSimple, Trash, Copy, Bell, Upload, DownloadSimple, ChatText,
} from "@phosphor-icons/react";

interface WrappedIconProps {
  size?: number;
  filled?: boolean;
  [key: string]: unknown;
}

/**
 * Wrap a Phosphor icon with default size and weight toggle.
 * Filters out `filled` to convert it to Phosphor's `weight` prop.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const wrapIcon = (Component: React.ComponentType<any>, extra: Record<string, unknown> = {}) =>
  ({ size = 20, filled, ...rest }: WrappedIconProps) =>
    <Component size={size} weight={filled ? "fill" : "regular"} {...extra} {...rest} />;

/** Verified badge — always uses filled weight */
const Verified = ({ size = 20, ...p }) =>
  <SealCheck size={size} weight="fill" color="#1D9BF0" {...p} />;

/**
 * Full icon map — pages can destructure only what they need.
 * Usage: import { Icons } from "../lib/icons"
 */
export const Icons = {
  // Navigation & UI
  Search:       wrapIcon(MagnifyingGlass),
  Filter:       wrapIcon(Funnel),
  ChevronLeft:  wrapIcon(CaretLeft),
  ChevronRight: wrapIcon(CaretRight),
  ChevronDown:  wrapIcon(CaretDown),
  ArrowLeft:    wrapIcon(ArrowLeft),
  ArrowRight:   wrapIcon(ArrowRight),
  ArrowUpRight: wrapIcon(ArrowUpRight),
  Menu:         wrapIcon(List),
  X:            wrapIcon(X),
  XCircle:      wrapIcon(XCircle),
  Eye:          wrapIcon(Eye),

  // Status & Feedback
  Star:         wrapIcon(Star),
  Heart:        wrapIcon(Heart),
  Check:        wrapIcon(Check),
  Verified,
  Shield:       wrapIcon(ShieldCheck),

  // Travel & Booking
  MapPin:       wrapIcon(MapPin),
  Calendar:     wrapIcon(CalendarBlank),
  Clock:        wrapIcon(Clock),
  Hotel:        wrapIcon(Buildings),
  Plane:        wrapIcon(Airplane),
  Takeoff:      wrapIcon(AirplaneTakeoff),
  Landing:      wrapIcon(AirplaneLanding),
  Bus:          wrapIcon(Bus),
  MapTrifold:   wrapIcon(MapTrifold),
  Bed:          wrapIcon(Bed),
  Suitcase:     wrapIcon(Suitcase),
  Passport:     wrapIcon(IdentificationCard),

  // People & Communication
  Users:        wrapIcon(Users),
  ChatCircle:   wrapIcon(ChatCircle),
  Envelope:     wrapIcon(Envelope),
  Phone:        wrapIcon(Phone),
  Send:         wrapIcon(PaperPlaneTilt),

  // Data & Sorting
  SortAsc:      wrapIcon(SortAscending),
  SortUpDown:   wrapIcon(ArrowsDownUp),
  BarChart:     wrapIcon(ChartBar),
  Scales:       wrapIcon(Scales),

  // Amenities & Services
  Sun:          wrapIcon(Sun),
  Path:         wrapIcon(Path),
  Coffee:       wrapIcon(Coffee),
  Drop:         wrapIcon(Drop),
  Currency:     wrapIcon(CurrencyCircleDollar),
  Stethoscope:  wrapIcon(Stethoscope),
  Elevator:     wrapIcon(Elevator),
  TShirt:       wrapIcon(TShirt),
  Headset:      wrapIcon(Headset),
  Broom:        wrapIcon(Broom),
  FirstAid:     wrapIcon(FirstAid),
  CookingPot:   wrapIcon(CookingPot),
  Gift:         wrapIcon(Gift),
  Tent:         wrapIcon(Tent),
  Wheelchair:   wrapIcon(Wheelchair),

  // Content & Media
  Images:       wrapIcon(Images),
  Tag:          wrapIcon(Tag),
  BookOpen:     wrapIcon(BookOpenText),
  Play:         wrapIcon(PlayCircle),
  News:         wrapIcon(Newspaper),
  Hamburger:    wrapIcon(Hamburger),
  Navigate:     wrapIcon(NavigationArrow),

  // Social
  Instagram:    wrapIcon(InstagramLogo),
  Facebook:     wrapIcon(FacebookLogo),
  Twitter:      wrapIcon(TwitterLogo),
  Youtube:      wrapIcon(YoutubeLogo),
  Linkedin:     wrapIcon(LinkedinLogo),
  Whatsapp:     wrapIcon(WhatsappLogo),

  // Agent Dashboard
  Pkg:          wrapIcon(Package),
  Book:         wrapIcon(BookOpen),
  Doc:          wrapIcon(FileText),
  User:         wrapIcon(User),
  Bank:         wrapIcon(Bank),
  Gear:         wrapIcon(Gear),
  Img:          wrapIcon(Image),
  Logout:       wrapIcon(SignOut),
  Plus:         wrapIcon(Plus),
  Edit:         wrapIcon(PencilSimple),
  Trash:        wrapIcon(Trash),
  Copy:         wrapIcon(Copy),
  Bell:         wrapIcon(Bell),
  ChevRight:    wrapIcon(CaretRight),
  Upload:       wrapIcon(Upload),
  Download:     wrapIcon(DownloadSimple),
  Msg:          wrapIcon(ChatText),
};
