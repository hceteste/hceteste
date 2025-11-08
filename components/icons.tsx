import React from 'react';
import {
    FaBars,
    FaTimes,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaArrowRight,
    FaCheckCircle,
    FaTools,
    FaShieldAlt,
    FaUsers,
    FaPaperclip,
    FaCommentDots,
    FaPaperPlane
} from 'react-icons/fa';

export const MenuIcon: React.FC<{ className?: string }> = ({ className }) => <FaBars className={className} />;
export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => <FaTimes className={className} />;
export const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => <FaPhoneAlt className={className} />;
export const MailIcon: React.FC<{ className?: string }> = ({ className }) => <FaEnvelope className={className} />;
export const LocationIcon: React.FC<{ className?: string }> = ({ className }) => <FaMapMarkerAlt className={className} />;
export const ArrowRightIcon: React.FC<{ className?: string }> = ({ className }) => <FaArrowRight className={className} />;
export const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => <FaCheckCircle className={className} />;
export const WrenchScrewdriverIcon: React.FC<{ className?: string }> = ({ className }) => <FaTools className={className} />;
export const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => <FaShieldAlt className={className} />;
export const UserGroupIcon: React.FC<{ className?: string }> = ({ className }) => <FaUsers className={className} />;
export const PaperClipIcon: React.FC<{ className?: string }> = ({ className }) => <FaPaperclip className={className} />;
export const ChatBubbleOvalLeftEllipsisIcon: React.FC<{ className?: string }> = ({ className }) => <FaCommentDots className={className} />;
export const SendIcon: React.FC<{ className?: string }> = ({ className }) => <FaPaperPlane className={className} />;