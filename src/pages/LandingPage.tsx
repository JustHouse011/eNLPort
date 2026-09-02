import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ArrowLeft, ThumbsUp, FileText, ShieldCheck, BarChart3, Linkedin, Facebook, Instagram, Twitter, Youtube, Eye, EyeOff, Check } from 'lucide-react';
import { PageTransition } from '../components/ui/PageTransition';
import logoSvg from '../imports/new_logo_full_colour.svg';
import personalAccountImage from '../imports/Personal Account.jpg';
import businessAccountImage from '../imports/Business account.jpeg';
import soleProprietorImage from '../imports/Sole Proprietor.jpg';
import closeCorporationImage from '../imports/Close corp.png';
import pushaImage from '../imports/Pusha.jpeg';
import ownerImage from '../imports/Owner.png';
import privateCompanyImage from '../imports/Private Company.png';
import ngoImage from '../imports/NGO.jpg';
import npoImage from '../imports/NPO.jpg';
import heroDressImage from '../imports/woman-purple-dress (2).png';
import nalaBackground from '../imports/woman-purple-dress__3_.jpg';
import backgroundCrest from '../imports/New_crest.png';
import backgroundCrestOne from '../imports/New_crest-1.png';
import bechaBackground from '../imports/2148956943.jpg';
import eImage from '../imports/e.png';
import { parseDOBFromSAID } from '../utils/idUtils';
import {
  FIELD_MISSING_ITEM_SUFFIX,
  INVALID_EMAIL_MESSAGE,
  INVALID_OWNERSHIP_PERCENTAGE_MESSAGE,
  MISSING_REQUIRED_FIELD_ALERT,
  MISSING_REQUIRED_FIELDS_ALERT,
  PHONE_NUMBER_REQUIRED_MESSAGE,
  INVALID_IMAGE_FILE_MESSAGE,
  REQUIRED_FIELD_MESSAGE,
} from '../utils/validationMessages';
import { showValidationAlert } from '../utils/alertHelper';
import { FileUploadDisplay } from '../components/FileUploadDisplay';

interface LandingPageProps {
  onLoginClick: () => void;
}

const cardsData = [
  {
    id: 'personal',
    title: 'Personal account',
    heading: 'A modern wallet for your everyday life.',
    description: 'Keep your personal spending, bills, and savings organized with instant insights.',
    image: personalAccountImage,
  },
  {
    id: 'business',
    title: 'Business account',
    heading: 'Manage payments and cash flow in one place.',
    description: 'Track invoices, card spending, and business cash flow with confidence.',
    image: businessAccountImage,
  },
];

const countries = [
  'Afghanistan',
  'Albania',
  'Algeria',
  'Andorra',
  'Angola',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Australia',
  'Austria',
  'Azerbaijan',
  'Bahamas',
  'Bahrain',
  'Bangladesh',
  'Barbados',
  'Belarus',
  'Belgium',
  'Belize',
  'Benin',
  'Bhutan',
  'Bolivia',
  'Bosnia and Herzegovina',
  'Botswana',
  'Brazil',
  'Brunei',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cabo Verde',
  'Cambodia',
  'Cameroon',
  'Canada',
  'Central African Republic',
  'Chad',
  'Chile',
  'China',
  'Colombia',
  'Comoros',
  'Costa Rica',
  'Croatia',
  'Cuba',
  'Cyprus',
  'Czech Republic',
  'Democratic Republic of the Congo',
  'Denmark',
  'Djibouti',
  'Dominica',
  'Dominican Republic',
  'Ecuador',
  'Egypt',
  'El Salvador',
  'Equatorial Guinea',
  'Eritrea',
  'Estonia',
  'Eswatini',
  'Ethiopia',
  'Fiji',
  'Finland',
  'France',
  'Gabon',
  'Gambia',
  'Georgia',
  'Germany',
  'Ghana',
  'Greece',
  'Grenada',
  'Guatemala',
  'Guinea',
  'Guinea-Bissau',
  'Guyana',
  'Haiti',
  'Honduras',
  'Hungary',
  'Iceland',
  'India',
  'Indonesia',
  'Iran',
  'Iraq',
  'Ireland',
  'Israel',
  'Italy',
  'Jamaica',
  'Japan',
  'Jordan',
  'Kazakhstan',
  'Kenya',
  'Kiribati',
  'Kosovo',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Latvia',
  'Lebanon',
  'Lesotho',
  'Liberia',
  'Libya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Madagascar',
  'Malawi',
  'Malaysia',
  'Maldives',
  'Mali',
  'Malta',
  'Marshall Islands',
  'Mauritania',
  'Mauritius',
  'Mexico',
  'Micronesia',
  'Moldova',
  'Monaco',
  'Mongolia',
  'Montenegro',
  'Morocco',
  'Mozambique',
  'Myanmar',
  'Namibia',
  'Nauru',
  'Nepal',
  'Netherlands',
  'New Zealand',
  'Nicaragua',
  'Niger',
  'Nigeria',
  'North Korea',
  'North Macedonia',
  'Norway',
  'Oman',
  'Pakistan',
  'Palau',
  'Panama',
  'Papua New Guinea',
  'Paraguay',
  'Peru',
  'Philippines',
  'Poland',
  'Portugal',
  'Qatar',
  'Romania',
  'Russia',
  'Rwanda',
  'Saint Kitts and Nevis',
  'Saint Lucia',
  'Saint Vincent and the Grenadines',
  'Samoa',
  'San Marino',
  'Sao Tome and Principe',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'Seychelles',
  'Sierra Leone',
  'Singapore',
  'Slovakia',
  'Slovenia',
  'Solomon Islands',
  'Somalia',
  'South Africa',
  'South Korea',
  'South Sudan',
  'Spain',
  'Sri Lanka',
  'Sudan',
  'Suriname',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Tanzania',
  'Thailand',
  'Timor-Leste',
  'Togo',
  'Tonga',
  'Trinidad and Tobago',
  'Tunisia',
  'Turkey',
  'Turkmenistan',
  'Tuvalu',
  'Uganda',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Uruguay',
  'Uzbekistan',
  'Vanuatu',
  'Vatican City',
  'Venezuela',
  'Vietnam',
  'Yemen',
  'Zambia',
  'Zimbabwe',
];

const phoneCountryOptions = [
  { name: 'South Africa', dialCode: '+27', digits: 9 },
  { name: 'United Kingdom', dialCode: '+44', digits: 10 },
  { name: 'United States', dialCode: '+1', digits: 10 },
  { name: 'Kenya', dialCode: '+254', digits: 9 },
  { name: 'Nigeria', dialCode: '+234', digits: 10 },
  { name: 'Australia', dialCode: '+61', digits: 9 },
];

const cleanNumericInput = (value: string) => value.replace(/\D/g, '');

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const getPhoneDigitsForCountry = (dialCode: string) => phoneCountryOptions.find((option) => option.dialCode === dialCode)?.digits ?? 9;

const isValidPhoneNumber = (value: string, dialCode: string) => {
  const digits = cleanNumericInput(value);
  const requiredDigits = getPhoneDigitsForCountry(dialCode);
  return digits.length === requiredDigits;
};

const isValidPercentage = (value: string) => {
  const digits = cleanNumericInput(value);
  if (digits === '') return false;
  const parsed = Number(digits);
  return !Number.isNaN(parsed) && parsed >= 0 && parsed <= 100;
};

export function LandingPage({ onLoginClick }: LandingPageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const businessCardsRef = useRef<HTMLDivElement | null>(null);
  const progressTrackerRef = useRef<HTMLDivElement | null>(null);
  const lastTrackerStepIndexRef = useRef<number>(-1);
  const [showBusinessPage, setShowBusinessPage] = useState(false);
  const [showBusinessAccountSelectionPage, setShowBusinessAccountSelectionPage] = useState(false);
  const [soleProprietorView, setSoleProprietorView] = useState(false);
  const [closeCorporationView, setCloseCorporationView] = useState(false);
  const [showCloseCorporationCreatePage, setShowCloseCorporationCreatePage] = useState(false);
  const [showOwnerSetup, setShowOwnerSetup] = useState(false);
  const [showOwnerIdentificationPage, setShowOwnerIdentificationPage] = useState(false);
  const [showSouthAfricanIDPage, setShowSouthAfricanIDPage] = useState(false);
  const [showPassportDetailsPage, setShowPassportDetailsPage] = useState(false);
  const [showVisaWorkPermitPage, setShowVisaWorkPermitPage] = useState(false);
  const [showBiometricsPage, setShowBiometricsPage] = useState(false);
  const [showContactDetailsPage, setShowContactDetailsPage] = useState(false);
  const [showPersonalWelcomePage, setShowPersonalWelcomePage] = useState(false);
  const [showBechaLearnMore, setShowBechaLearnMore] = useState(false);
  const [showNalaLearnMore, setShowNalaLearnMore] = useState(false);
  const [showPersonalIdentificationPage, setShowPersonalIdentificationPage] = useState(false);
  const [showPersonalSouthAfricanIDPage, setShowPersonalSouthAfricanIDPage] = useState(false);
  const [showPersonalPassportDetailsPage, setShowPersonalPassportDetailsPage] = useState(false);
  const [showPersonalBiometricsPage, setShowPersonalBiometricsPage] = useState(false);
  const [showOTPPage, setShowOTPPage] = useState(false);
  const [showLoginDetailsPage, setShowLoginDetailsPage] = useState(false);
  const [showPersonalDetailsPage, setShowPersonalDetailsPage] = useState(false);
  const [showPersonalIncomePage, setShowPersonalIncomePage] = useState(false);
  const [showPersonalAddressPage, setShowPersonalAddressPage] = useState(false);
  const [showPersonalProofOfAddressPage, setShowPersonalProofOfAddressPage] = useState(false);
  const [showDirectorsDetailsPage, setShowDirectorsDetailsPage] = useState(false);
  const [directorDetailsStep, setDirectorDetailsStep] = useState<'personal' | 'address' | 'identity'>('personal');
  const [showBusinessDetailsPage, setShowBusinessDetailsPage] = useState(false);
  const [businessDetailsStep, setBusinessDetailsStep] = useState<'details' | 'address' | 'compliance'>('details');
  const [showBusinessContactDetailsPage, setShowBusinessContactDetailsPage] = useState(false);
  const [showBusinessComplianceDocumentsPage, setShowBusinessComplianceDocumentsPage] = useState(false);
  const [showSignatoryComplianceDocumentsPage, setShowSignatoryComplianceDocumentsPage] = useState(false);
  const [showUBOOwnershipPage, setShowUBOOwnershipPage] = useState(false);
  const [showUBOAgreementPage, setShowUBOAgreementPage] = useState(false);
  const [showReviewPage, setShowReviewPage] = useState(false);
  const [showTermsPage, setShowTermsPage] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showSuccessPage, setShowSuccessPage] = useState(false);
  const [showAuthorisedSignatoryPage, setShowAuthorisedSignatoryPage] = useState(false);
  const [directorsPageSource, setDirectorsPageSource] = useState<'login' | 'id' | null>(null);
  const [uboNumberOfDirectors, setUboNumberOfDirectors] = useState('');
  const [uboOwners, setUboOwners] = useState<Array<{ id: number; stakeholderType: string; name: string; companyRegistrationNumber?: string; ownershipPercentage: string; documents: File[]; holdingIdPhoto: File[]; collapsed: boolean }>>([
    { id: 1, stakeholderType: '', name: '', companyRegistrationNumber: '', ownershipPercentage: '', documents: [] as File[], holdingIdPhoto: [] as File[], collapsed: false },
  ]);
  const [expandedUboOwnerId, setExpandedUboOwnerId] = useState<number>(1);
  const [uboAgreementConfirmed, setUboAgreementConfirmed] = useState(false);
  const [selectedSoleAccount, setSelectedSoleAccount] = useState<'pusha' | 'owner'>('pusha');
  const [selectedCloseAccount, setSelectedCloseAccount] = useState<'owner' | null>(null);
  const [selectedBusinessType, setSelectedBusinessType] = useState<'sole-proprietor' | 'close-corporation' | 'private-company' | 'ngo' | 'npo' | null>(null);
  const isSoleProprietorFlow = selectedSoleAccount === 'pusha';
  const isNGOFlow = selectedBusinessType === 'ngo';
  const isMemberBasedBusiness = selectedBusinessType === 'close-corporation' || selectedBusinessType === 'npo';
  const shouldSkipUBOFlow = isSoleProprietorFlow || isNGOFlow;
  const selectedBusinessTypeTitle = selectedBusinessType === 'private-company'
    ? 'Private Company'
    : selectedBusinessType === 'close-corporation'
      ? 'Close Corporation'
      : selectedBusinessType === 'sole-proprietor'
        ? 'Owner Account'
        : selectedBusinessType === 'ngo'
          ? 'NGO'
          : selectedBusinessType === 'npo'
            ? 'Cooperatives'
            : 'Business';
  const selectedBusinessBackground = selectedBusinessType === 'private-company' || selectedBusinessType === 'npo'
    ? privateCompanyImage
    : selectedBusinessType === 'close-corporation'
      ? closeCorporationImage
      : selectedBusinessType === 'sole-proprietor'
        ? (selectedSoleAccount === 'pusha' ? pushaImage : soleProprietorImage)
        : closeCorporationImage;
  const selectedBusinessAltText = selectedBusinessType === 'sole-proprietor' && selectedSoleAccount === 'pusha'
    ? 'Pusha Account background'
    : `${selectedBusinessTypeTitle} background`;
  const selectedBusinessDescription = selectedBusinessType === 'private-company' || selectedBusinessType === 'npo'
    ? 'Confirm the structure of your private company so we can recommend the right banking solution.'
    : selectedBusinessType === 'close-corporation'
      ? 'Confirm the structure of your close corporation so we can recommend the right banking solution.'
      : selectedBusinessType === 'sole-proprietor'
        ? 'Confirm the structure of your owner account so we can recommend the right banking solution.'
        : 'Confirm your business structure so we can recommend the right banking solution.';
  const [selectedIdentificationType, setSelectedIdentificationType] = useState<'id' | 'passport' | null>(null);
  const [selectedPersonalIdentificationType, setSelectedPersonalIdentificationType] = useState<'id' | 'passport' | null>('id');
  const [personalAccountType, setPersonalAccountType] = useState<'becha' | 'nala'>('becha');
  const rightSideBackground = personalAccountType === 'nala' ? nalaBackground : bechaBackground;
  const [onboardingFlowType, setOnboardingFlowType] = useState<'personal' | 'business' | null>(null);
  const [ownerIDNumber, setOwnerIDNumber] = useState('');
  const [ownerIDProofFiles, setOwnerIDProofFiles] = useState<File[]>([]);
  const [ownerIDProofFileNames, setOwnerIDProofFileNames] = useState<string[]>([]);
  const [passportNumber, setPassportNumber] = useState('');
  const [passportProofFiles, setPassportProofFiles] = useState<File[]>([]);
  const [passportProofFileNames, setPassportProofFileNames] = useState<string[]>([]);
  const [visaFiles, setVisaFiles] = useState<File[]>([]);
  const [visaFileNames, setVisaFileNames] = useState<string[]>([]);
  const [permitFiles, setPermitFiles] = useState<File[]>([]);
  const [permitFileNames, setPermitFileNames] = useState<string[]>([]);
  const [contactCellNumber, setContactCellNumber] = useState('');
  const [contactCountryDialCode, setContactCountryDialCode] = useState('+27');
  const [contactEmailAddress, setContactEmailAddress] = useState('');
  const [contactPreference, setContactPreference] = useState<'sms' | 'email' | null>(null);
  const [personalFullName, setPersonalFullName] = useState('');
  const [personalDateOfBirth, setPersonalDateOfBirth] = useState('');
  const [personalTitle, setPersonalTitle] = useState('');
  const [personalGender, setPersonalGender] = useState('');
  
  const [personalIncomeBracket, setPersonalIncomeBracket] = useState('');
  const [personalSourceOfIncome, setPersonalSourceOfIncome] = useState('');
  const [personalStreetNumber, setPersonalStreetNumber] = useState('');
  const [personalStreetName, setPersonalStreetName] = useState('');
  const [personalSuburb, setPersonalSuburb] = useState('');
  const [personalCity, setPersonalCity] = useState('');
  const [personalProvince, setPersonalProvince] = useState('');
  const [personalPostalCode, setPersonalPostalCode] = useState('');
  const [personalCountry, setPersonalCountry] = useState('South Africa');
  const [personalProofAddressFiles, setPersonalProofAddressFiles] = useState<File[]>([]);
  const [personalProofAddressFileNames, setPersonalProofAddressFileNames] = useState<string[]>([]);
  const [businessContactCountryDialCode, setBusinessContactCountryDialCode] = useState('+27');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginConfirmPassword, setLoginConfirmPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showLoginConfirmPassword, setShowLoginConfirmPassword] = useState(false);
  const [fieldAlertMessage, setFieldAlertMessage] = useState('');
  const [showFieldAlert, setShowFieldAlert] = useState(false);
  const [directorFirstName, setDirectorFirstName] = useState('');
  const [directorSurname, setDirectorSurname] = useState('');
  const [directorFullName, setDirectorFullName] = useState('');
  const [directorIdentificationType, setDirectorIdentificationType] = useState<'id' | 'passport'>('id');
  const [directorIDNumber, setDirectorIDNumber] = useState('');
  const [directorDOB, setDirectorDOB] = useState('');
  const [directorPhone, setDirectorPhone] = useState('');
  const [directorEmail, setDirectorEmail] = useState('');
  const [directorOwnershipPercentage, setDirectorOwnershipPercentage] = useState('');
  const [directorRole, setDirectorRole] = useState('');
  const [directorVotingRights, setDirectorVotingRights] = useState('');
  const [savedDirectorDetails, setSavedDirectorDetails] = useState<{ firstName: string; surname: string; fullName: string; idNumber: string; dob: string; title: string; gender: string; taxCountry: string; selectedIdentificationType: string; addressType?: string; streetHousePlotNumber?: string; streetName?: string; city?: string; province?: string } | null>(null);
  const [directorDetailsSaveMessage, setDirectorDetailsSaveMessage] = useState('');
  const [directorPrefilledFromID, setDirectorPrefilledFromID] = useState(false);
  const [personalPrefilledFromID, setPersonalPrefilledFromID] = useState(false);
  const [directorTitle, setDirectorTitle] = useState('');
  const [directorGender, setDirectorGender] = useState('');
  const [directorTaxCountry, setDirectorTaxCountry] = useState('');
  const [directorAddressType, setDirectorAddressType] = useState('');
  const [directorStreetHousePlotNumber, setDirectorStreetHousePlotNumber] = useState('');
  const [directorStreetName, setDirectorStreetName] = useState('');
  const [directorCity, setDirectorCity] = useState('');
  const [directorProvince, setDirectorProvince] = useState('');
  const [directorIdSelfieFiles, setDirectorIdSelfieFiles] = useState<File[]>([]);
  const [directorProofAddressFiles, setDirectorProofAddressFiles] = useState<File[]>([]);
  const [directorIDDocumentFiles, setDirectorIDDocumentFiles] = useState<File[]>([]);
  const [businessSourceOfIncome, setBusinessSourceOfIncome] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessTradingName, setBusinessTradingName] = useState('');
  const [businessRegistrationNumber, setBusinessRegistrationNumber] = useState('');
  const [businessVATNumber, setBusinessVATNumber] = useState('');
  const [businessIndustry, setBusinessIndustry] = useState('');
  const [businessTurnover, setBusinessTurnover] = useState('');
  const [businessContactNumber, setBusinessContactNumber] = useState('');
  const [businessContactEmail, setBusinessContactEmail] = useState('');
  const [businessStreetAddress, setBusinessStreetAddress] = useState('');
  const [businessEmployeeCount, setBusinessEmployeeCount] = useState('');
  const [businessEstablishedDate, setBusinessEstablishedDate] = useState('');
  const [businessNumberOfDirectors, setBusinessNumberOfDirectors] = useState('');
  const [businessNumberOfAuthorisedSignatories, setBusinessNumberOfAuthorisedSignatories] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const handler = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const btn = target.closest('button') as HTMLButtonElement | null;
      if (!btn) return;
      const isDisabled = btn.hasAttribute('disabled') || btn.getAttribute('aria-disabled') === 'true' || btn.className.indexOf('cursor-not-allowed') !== -1;
      if (isDisabled) {
        e.preventDefault();
        e.stopPropagation();
        setFieldAlertMessage(MISSING_REQUIRED_FIELDS_ALERT);
        setShowFieldAlert(true);
      }
    };
    document.addEventListener('click', handler, true);
    return () => document.removeEventListener('click', handler, true);
  }, []);

  useEffect(() => {
    const savedItem = localStorage.getItem('enlSavedDirectorDetails');
    if (!savedItem) return;
    try {
      const parsed = JSON.parse(savedItem);
      if (parsed && typeof parsed === 'object') {
        setSavedDirectorDetails(parsed);
      }
    } catch {
      // ignore malformed storage
    }
  }, []);

  const validateRequired = (fieldId: string, value: string, required = true) => {
    if (!required) return;
    const v = (value ?? '').toString().trim();
    setFieldErrors((prev: Record<string, string>) => {
      const next = { ...prev };
      if (v === '') {
        next[fieldId] = REQUIRED_FIELD_MESSAGE;
      } else {
        delete next[fieldId];
      }
      return next;
    });
  };

  const handleFormBlurCapture = (e: React.FocusEvent) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement | null;
    if (!target || !target.id) return;
    const required = target.hasAttribute('required');
    const value = (target as HTMLInputElement).value ?? '';
    validateRequired(target.id, value, required);
  };
  const renderMissingFields = (items: string[]) => {
    if (!items || items.length === 0) return null;
    return (
      <div className="mt-4 mb-4 rounded-md border border-rose-100 bg-rose-50 p-3 text-sm text-rose-700">
        <p className="font-medium">Missing required fields:</p>
        <ul className="mt-2 list-disc pl-5">
          {items.map((it) => (
            <li key={it}>{`${it}${FIELD_MISSING_ITEM_SUFFIX}`}</li>
          ))}
        </ul>
      </div>
    );
  };

  const renderWarningText = (message: string) => (
    <p className="mt-2 flex items-start gap-2 text-sm text-rose-600" role="alert">
      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-rose-700">!</span>
      <span>{message}</span>
    </p>
  );

  const renderTooltip = (text: string) => (
    <div className="group relative inline-block">
      <svg className="h-4 w-4 text-slate-400 cursor-help" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 115 0c0 1.5-2 2-2 3.5" />
        <path d="M12 17h.01" />
      </svg>
      <div className="invisible group-hover:visible absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 text-sm text-slate-700 bg-white border border-slate-200 rounded-md max-w-[85vw] sm:max-w-xs shadow-sm break-words">
        {text}
        <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-2 w-3 h-3 bg-white border border-slate-200 rotate-45" />
      </div>
    </div>
  );

  const renderMissingFieldAlert = () => (
    showFieldAlert ? (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
        <div className="w-full max-w-md rounded-[20px] bg-white p-6 shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">Missing information</h2>
              <p className="mt-2 text-sm text-slate-600">{MISSING_REQUIRED_FIELD_ALERT}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowFieldAlert(false)}
              className="text-slate-400 transition hover:text-slate-600"
              aria-label="Close alert"
            >
              ×
            </button>
          </div>
          <div className="mt-4 rounded-[13px] bg-slate-50 p-4 text-sm text-slate-700 border border-slate-200">
            {fieldAlertMessage}
          </div>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => setShowFieldAlert(false)}
              className="rounded-[13px] bg-[#662E91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7d3aaa]"
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    ) : null
  );

  const [businessProofAddressFiles, setBusinessProofAddressFiles] = useState<File[]>([]);
  const [businessProofAddressFileNames, setBusinessProofAddressFileNames] = useState<string[]>([]);
  const [businessCKCertificateFiles, setBusinessCKCertificateFiles] = useState<File[]>([]);
  const [businessCKCertificateFileNames, setBusinessCKCertificateFileNames] = useState<string[]>([]);
  const [businessTaxClearanceFiles, setBusinessTaxClearanceFiles] = useState<File[]>([]);
  const [businessTaxClearanceFileNames, setBusinessTaxClearanceFileNames] = useState<string[]>([]);
  const [businessSocialServicesRegistrationFiles, setBusinessSocialServicesRegistrationFiles] = useState<File[]>([]);
  const [businessSocialServicesRegistrationFileNames, setBusinessSocialServicesRegistrationFileNames] = useState<string[]>([]);
  const [businessTaxExemptionDocumentFiles, setBusinessTaxExemptionDocumentFiles] = useState<File[]>([]);
  const [businessTaxExemptionDocumentFileNames, setBusinessTaxExemptionDocumentFileNames] = useState<string[]>([]);
  const [businessTaxExemptionLetterFiles, setBusinessTaxExemptionLetterFiles] = useState<File[]>([]);
  const [businessTaxExemptionLetterFileNames, setBusinessTaxExemptionLetterFileNames] = useState<string[]>([]);
  const [businessConstitutionDocumentFiles, setBusinessConstitutionDocumentFiles] = useState<File[]>([]);
  const [businessConstitutionDocumentFileNames, setBusinessConstitutionDocumentFileNames] = useState<string[]>([]);
  const [businessMOIFiles, setBusinessMOIFiles] = useState<File[]>([]);
  const [businessMOIFileNames, setBusinessMOIFileNames] = useState<string[]>([]);
  const [businessUBOMandateFiles, setBusinessUBOMandateFiles] = useState<File[]>([]);
  const [businessUBOMandateFileNames, setBusinessUBOMandateFileNames] = useState<string[]>([]);
  const [signatoryProofIdentityFiles, setSignatoryProofIdentityFiles] = useState<File[]>([]);
  const [signatoryProofIdentityFileNames, setSignatoryProofIdentityFileNames] = useState<string[]>([]);
  const [signatoryWorkPermitFiles, setSignatoryWorkPermitFiles] = useState<File[]>([]);
  const [signatoryWorkPermitFileNames, setSignatoryWorkPermitFileNames] = useState<string[]>([]);
  const [signatoryProofAddressFiles, setSignatoryProofAddressFiles] = useState<File[]>([]);
  const [signatoryProofAddressFileNames, setSignatoryProofAddressFileNames] = useState<string[]>([]);
  const [signatoryFullName, setSignatoryFullName] = useState('');
  const [signatoryIdNumber, setSignatoryIdNumber] = useState('');
  const [signatoryContactNumber, setSignatoryContactNumber] = useState('');
  const [signatoryAlternateContactNumber, setSignatoryAlternateContactNumber] = useState('');
  const [signatoryEmail, setSignatoryEmail] = useState('');
  const [signatoryResidentialAddress, setSignatoryResidentialAddress] = useState('');
  const [signatoryPosition, setSignatoryPosition] = useState('');
  const [signatoryDateOfBirth, setSignatoryDateOfBirth] = useState('');
  const [signatoryPrefilledFromID, setSignatoryPrefilledFromID] = useState(false);
  const [signatoryTitle, setSignatoryTitle] = useState('');
  const [signatoryGender, setSignatoryGender] = useState('');
  const [signatoryTaxResidentIn, setSignatoryTaxResidentIn] = useState('');
  const [signatoryFirstName, setSignatoryFirstName] = useState('');
  const [signatorySurname, setSignatorySurname] = useState('');
  const [signatoryAddressType, setSignatoryAddressType] = useState('House');
  const [signatoryStreetNumber, setSignatoryStreetNumber] = useState('');
  const [signatoryStreetName, setSignatoryStreetName] = useState('');
  const [signatoryCity, setSignatoryCity] = useState('');
  const [signatoryProvince, setSignatoryProvince] = useState('');
  const [signatoryList, setSignatoryList] = useState<Array<{
    id: number;
    fullName: string;
    idNumber: string;
    contactNumber: string;
    alternateContactNumber: string;
    email: string;
    address: string;
    position: string;
  }>>([]);
  const signatoryAddressTypes = ['House', 'Townhouse', 'Apartment', 'Plot/Farm'];

  const currentSignatoryFullName = [signatoryFirstName, signatorySurname].filter(Boolean).join(' ');

  useEffect(() => {
    setSignatoryFullName(currentSignatoryFullName);
  }, [currentSignatoryFullName]);

  useEffect(() => {
    const addressParts = [
      signatoryAddressType,
      signatoryStreetNumber ? `${signatoryStreetNumber} ${signatoryStreetName}`.trim() : signatoryStreetName,
      signatoryCity,
      signatoryProvince,
    ].filter(Boolean).join(', ');
    setSignatoryResidentialAddress(addressParts);
  }, [signatoryAddressType, signatoryStreetNumber, signatoryStreetName, signatoryCity, signatoryProvince]);

  const southAfricanProvinces = [
    'Gauteng',
    'KwaZulu-Natal',
    'Western Cape',
    'Eastern Cape',
    'Mpumalanga',
    'Limpopo',
    'North West',
    'Free State',
    'Northern Cape',
  ];
  const industryOptions = [
    'Agriculture',
    'Construction',
    'Education',
    'Energy',
    'Entertainment',
    'Finance',
    'Healthcare',
    'Hospitality',
    'Information Technology',
    'Manufacturing',
    'Marketing & Advertising',
    'Mining',
    'Professional Services',
    'Real Estate',
    'Retail',
    'Telecommunications',
    'Transportation & Logistics',
    'Wholesale',
  ];

  const turnoverOptions = [
    { value: '0-1000', label: 'R0 - R1,000', min: 0, max: 1000 },
    { value: '1000-10000', label: 'R1,000 - R10,000', min: 1000, max: 10000 },
    { value: '10000-50000', label: 'R10,000 - R50,000', min: 10000, max: 50000 },
    { value: '50000-100000', label: 'R50,000 - R100,000', min: 50000, max: 100000 },
    { value: '100000-500000', label: 'R100,000 - R500,000', min: 100000, max: 500000 },
    { value: '500000-1000000', label: 'R500,000 - R1,000,000', min: 500000, max: 1000000 },
    { value: '1000000-5000000', label: 'R1,000,000 - R5,000,000', min: 1000000, max: 5000000 },
    { value: '5000000-10000000', label: 'R5,000,000 - R10,000,000', min: 5000000, max: 10000000 },
    { value: '10000000-20000000', label: 'R10,000,000 - R20,000,000', min: 10000000, max: 20000000 },
    { value: '20000000+', label: 'R20,000,000+', min: 20000000, max: null },
  ];
  const sourceOfIncomeOptions = [
    'Salaries and wages',
    'Business profits',
    'Rental income',
    'Investment income',
    'Pension or retirement income',
    'Other',
  ];
  const [businessSuburb, setBusinessSuburb] = useState('');
  const [businessCity, setBusinessCity] = useState('');
  const [businessProvince, setBusinessProvince] = useState('');
  const getBusinessTurnoverRange = (value: string) => turnoverOptions.find((option) => option.value === value) ?? null;
  const OTP_LENGTH = 4;
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(''));
  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [hasSavedProgress, setHasSavedProgress] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [showSaveForLaterModal, setShowSaveForLaterModal] = useState(false);
  const [savedProgressExpiryLabel, setSavedProgressExpiryLabel] = useState('24h 00m');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const backgroundImageRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const findScrollParent = (element: HTMLElement | null): HTMLElement | Window | null => {
    let parent = element?.parentElement;
    while (parent) {
      const style = window.getComputedStyle(parent);
      const overflowY = style.overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') && parent.scrollHeight > parent.clientHeight) {
        return parent;
      }
      parent = parent.parentElement;
    }
    return window;
  };

  useEffect(() => {
    if (!backgroundImageRef.current || !closeCorporationView) return;

    let ticking = false;
    const scrollParent = findScrollParent(backgroundImageRef.current) || window;

    const handleScroll = () => {
      const imageEl = backgroundImageRef.current;
      if (ticking || !imageEl) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const containerRect = imageEl.parentElement?.getBoundingClientRect();
        if (containerRect) {
          const offset = Math.round((containerRect.top - window.innerHeight * 0.5) * 0.12);
          imageEl.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
          imageEl.style.willChange = 'transform';
        }
        ticking = false;
      });
    };

    scrollParent.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => scrollParent.removeEventListener('scroll', handleScroll);
  }, [closeCorporationView]);
  const businessCards = [
    { id: 'sole-proprietor', title: 'Sole Proprietor', image: soleProprietorImage },
    { id: 'close-corporation', title: 'Close Corporation', image: closeCorporationImage },
    { id: 'private-company', title: 'Private Company', image: privateCompanyImage },
    { id: 'ngo', title: 'NGO', image: ngoImage },
    { id: 'npo', title: 'Cooperatives', image: npoImage },
  ];

  const filteredBusinessCards = selectedSoleAccount === 'owner'
    ? businessCards.filter((card) => card.id !== 'sole-proprietor')
    : businessCards;

  const businessAccountSelectionCards = [
    {
      id: 'pusha',
      title: 'Pusha Account',
      description: 'For sole proprietors with a turnover of R0 - R500 000 p.a.',
      image: pushaImage,
    },
    {
      id: 'owner',
      title: 'Owner Account',
      description: 'For businesses with a turnover of R0 - R60 Million p.a.',
      image: ownerImage,
    },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % cardsData.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + cardsData.length) % cardsData.length);
  const businessPrevSlide = () => {
    if (!businessCardsRef.current) return;
    businessCardsRef.current.scrollBy({ left: -businessCardsRef.current.clientWidth, behavior: 'smooth' });
  };
  const businessNextSlide = () => {
    if (!businessCardsRef.current) return;
    businessCardsRef.current.scrollBy({ left: businessCardsRef.current.clientWidth, behavior: 'smooth' });
  };

  // Social Media Footer Component
  const SocialMediaFooter = () => (
    <div className="mt-auto pt-8 border-t border-[#E5E7EB] flex gap-4">
      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#662E91] hover:text-[#7d3aaa] transition">
        <Linkedin size={20} />
      </a>
      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[#662E91] hover:text-[#7d3aaa] transition">
        <Facebook size={20} />
      </a>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#662E91] hover:text-[#7d3aaa] transition">
        <Instagram size={20} />
      </a>
      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#662E91] hover:text-[#7d3aaa] transition">
        <Twitter size={20} />
      </a>
      <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-[#662E91] hover:text-[#7d3aaa] transition">
        <Youtube size={20} />
      </a>
    </div>
  );

  const RightPanelGlassBox = ({ title }: { title: string }) => (
    <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">{title}</h2>
        <p className="mt-3 text-sm text-slate-200">Fast onboarding with secure document capture, tailored guidance, and bank-grade protection.</p>
      </div>
      <div className="space-y-4">
        <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
            <ThumbsUp className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Fast approvals</p>
            <p className="mt-1 text-sm text-white">Move through your onboarding steps quickly with clear progress and instant checks.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Document-ready</p>
            <p className="mt-1 text-sm text-white">Upload IDs, permits, or business documents securely in a few easy steps.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Secure data</p>
            <p className="mt-1 text-sm text-white">We keep your information protected through every onboarding stage.</p>
          </div>
        </div>
      </div>
    </div>
  );


  

  useEffect(() => {
    if (showDirectorsDetailsPage && directorsPageSource === 'id' && ownerIDNumber) {
      if (!directorIDNumber) {
        setDirectorIDNumber(ownerIDNumber);
        setDirectorPrefilledFromID(true);
      }
      if (!directorDOB) {
        setDirectorDOB(parseDOBFromSAID(ownerIDNumber));
        setDirectorPrefilledFromID(true);
      }
    }
    if (!showBiometricsPage) {
      stopCamera();
    }
    // stop camera when component unmounts
    return () => stopCamera();
  }, [showDirectorsDetailsPage, directorsPageSource, ownerIDNumber, directorIDNumber, directorDOB, showBiometricsPage]);

  useEffect(() => {
    if (showDirectorsDetailsPage) {
      setDirectorDetailsStep('personal');
    }
  }, [showDirectorsDetailsPage]);

  // Prefill personal date of birth from South African ID when arriving at the "Tell Us About You" page
  useEffect(() => {
    if (showPersonalDetailsPage && !personalDateOfBirth && ownerIDNumber) {
      const parsed = parseDOBFromSAID(ownerIDNumber);
      if (parsed) setPersonalDateOfBirth(parsed);
    }
  }, [showPersonalDetailsPage, ownerIDNumber, personalDateOfBirth]);

  // Also prefill immediately when an ID number is entered/changed (but don't override manual edits)
  useEffect(() => {
    if (!ownerIDNumber) return;
    const parsed = parseDOBFromSAID(ownerIDNumber);
    if (parsed && (!personalDateOfBirth || personalPrefilledFromID)) {
      setPersonalDateOfBirth(parsed);
      setPersonalPrefilledFromID(true);
    }
  }, [ownerIDNumber]);

  // Prefill director DOB immediately when director ID is entered
  useEffect(() => {
    if (!directorIDNumber) return;
    const parsed = parseDOBFromSAID(directorIDNumber);
    if (parsed && (!directorDOB || directorPrefilledFromID)) {
      setDirectorDOB(parsed);
      setDirectorPrefilledFromID(true);
    }
  }, [directorIDNumber]);

  // Prefill signatory DOB immediately when signatory ID is entered
  useEffect(() => {
    if (!signatoryIdNumber) return;
    const parsed = parseDOBFromSAID(signatoryIdNumber);
    if (parsed && (!signatoryDateOfBirth || signatoryPrefilledFromID)) {
      setSignatoryDateOfBirth(parsed);
      setSignatoryPrefilledFromID(true);
    }
  }, [signatoryIdNumber]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err) {
      console.error('Camera start failed', err);
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      }
    } catch (e) {
      // ignore
    }
    setIsCameraActive(false);
  };

  const getExpiryLabel = (savedAt: number) => {
    const expiresAt = savedAt + 24 * 60 * 60 * 1000;
    const remaining = Math.max(0, expiresAt - Date.now());
    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
  };

  useEffect(() => {
    const savedProgress = localStorage.getItem('enlUserDashboardProgress');
    if (savedProgress) {
      setSaveStatus('Saved progress is available in your browser.');
      setHasSavedProgress(true);
      try {
        const progress = JSON.parse(savedProgress) as { savedAt?: number };
        const savedAt = progress.savedAt ? Number(progress.savedAt) : Date.now();
        setSavedProgressExpiryLabel(getExpiryLabel(savedAt));
      } catch {
        setSavedProgressExpiryLabel('24h 00m');
      }
    }
  }, []);

  function getCurrentPage() {
    if (showLoginDetailsPage) return 'loginDetails';
    if (showPersonalDetailsPage) return 'personalDetails';
    if (showPersonalIncomePage) return 'personalIncome';
    if (showPersonalAddressPage) return 'personalAddress';
    if (showPersonalProofOfAddressPage) return 'personalProofOfAddress';
    if (showDirectorsDetailsPage) return 'directorsDetails';
    if (showOTPPage) return 'otp';
    if (showContactDetailsPage) return 'contactDetails';
    if (showBiometricsPage) return 'biometrics';
    if (showPersonalPassportDetailsPage) return 'personalPassportDetails';
    if (showPersonalSouthAfricanIDPage) return 'personalSouthAfricanID';
    if (showPersonalIdentificationPage) return 'personalIdentification';
    if (showPersonalWelcomePage) return 'personalWelcome';
    if (showVisaWorkPermitPage) return 'visaWorkPermit';
    if (showPassportDetailsPage) return 'passportDetails';
    if (showSouthAfricanIDPage) return 'southAfricanID';
    if (showOwnerIdentificationPage) return 'ownerIdentification';
    if (showBusinessAccountSelectionPage) return 'businessSelection';
    if (showBusinessPage) return 'business';
    if (showCloseCorporationCreatePage) return 'closeCorporationCreate';
    if (showBusinessDetailsPage) return 'businessDetails';
    if (showBusinessContactDetailsPage) return 'businessContactDetails';
    if (showBusinessComplianceDocumentsPage) return 'businessComplianceDocuments';
    if (showSignatoryComplianceDocumentsPage) return 'signatoryComplianceDocuments';
    if (showUBOOwnershipPage) return 'uboOwnership';
    if (showUBOAgreementPage) return 'uboAgreement';
    if (showReviewPage) return 'review';
    if (showTermsPage) return 'terms';
    if (showSuccessPage) return 'success';
    if (showAuthorisedSignatoryPage) return 'authorisedSignatory';
    if (showOwnerSetup) return 'ownerSetup';
    return 'home';
  }

  function getProgressMeta(page: string) {
    const personalStepLabels: Record<string, string> = {
      personalWelcome: 'Welcome',
      personalIdentification: 'Choose ID type',
      personalSouthAfricanID: 'SA ID details',
      personalPassportDetails: 'Passport details',
      personalBiometrics: 'Biometrics',
      personalDetails: 'Personal details',
      personalAddress: 'Address',
      personalProofOfAddress: 'Proof of address',
      personalIncome: 'Income',
      loginDetails: 'Login details',
      otp: 'OTP verification',
      terms: 'Terms & conditions',
      success: 'Complete',
    };

    const businessStepLabels: Record<string, string> = {
      businessSelection: 'Choose account',
      business: 'Business setup',
      closeCorporationCreate: 'Create company profile',
      businessDetails: 'Business details',
      directorsDetails: 'Directors details',
      businessContactDetails: 'Business contact',
      businessComplianceDocuments: 'Compliance docs',
      signatoryComplianceDocuments: 'Signatory docs',
      authorisedSignatory: 'Authorised signatory',
      uboOwnership: 'UBO ownership',
      uboAgreement: 'UBO agreement',
      review: 'Review',
      terms: 'Terms & conditions',
      success: 'Complete',
    };

    // Ensure cooperatives and close-corporations show 'Members details' consistently
    businessStepLabels['directorsDetails'] = isMemberBasedBusiness ? 'Members details' : businessStepLabels['directorsDetails'];

    const ownerStepLabels: Record<string, string> = {
      ownerSetup: 'Owner setup',
      ownerIdentification: 'Owner identification',
      southAfricanID: 'SA ID details',
      passportDetails: 'Passport details',
      visaWorkPermit: 'Visa / permit',
      biometrics: 'Biometrics',
      contactDetails: 'Contact details',
      uboOwnership: 'UBO ownership',
      uboAgreement: 'UBO agreement',
      review: 'Review',
      terms: 'Terms & conditions',
      success: 'Complete',
    };

    const personalSteps = [
      'personalWelcome',
      'personalIdentification',
      'personalSouthAfricanID',
      'personalPassportDetails',
      'personalBiometrics',
      'personalDetails',
      'personalAddress',
      ...(personalAccountType === 'nala' ? ['personalProofOfAddress'] : []),
      'personalIncome',
      'loginDetails',
      'otp',
      'terms',
      'success',
    ];

    const businessSteps = [
      'businessSelection',
      'business',
      'closeCorporationCreate',
      'directorsDetails',
      'businessDetails',
      'businessContactDetails',
      'businessComplianceDocuments',
      'signatoryComplianceDocuments',
      'authorisedSignatory',
      'uboOwnership',
      'uboAgreement',
      'review',
      'terms',
      'success',
    ];

    const ownerSteps = [
      'ownerSetup',
      'ownerIdentification',
      'southAfricanID',
      'passportDetails',
      'visaWorkPermit',
      'biometrics',
      'contactDetails',
      'uboOwnership',
      'uboAgreement',
      'review',
      'terms',
      'success',
    ];

    if (personalSteps.includes(page)) {
      const stepIndex = personalSteps.indexOf(page);
      return {
        current: stepIndex + 1,
        total: personalSteps.length,
        label: personalStepLabels[page] ?? 'Progress',
        steps: personalSteps.map((step) => ({
          key: step,
          label: personalStepLabels[step] ?? 'Step',
        })),
      };
    }

    if (businessSteps.includes(page)) {
      const stepIndex = businessSteps.indexOf(page);
      return {
        current: stepIndex + 1,
        total: businessSteps.length,
        label: page === 'directorsDetails' && isMemberBasedBusiness
          ? 'Members details'
          : businessStepLabels[page] ?? 'Progress',
        steps: businessSteps.map((step) => ({
          key: step,
          label: step === 'directorsDetails' && isMemberBasedBusiness
            ? 'Members details'
            : businessStepLabels[step] ?? 'Step',
        })),
      };
    }

    if (ownerSteps.includes(page)) {
      const stepIndex = ownerSteps.indexOf(page);
      return {
        current: stepIndex + 1,
        total: ownerSteps.length,
        label: ownerStepLabels[page] ?? 'Progress',
        steps: ownerSteps.map((step) => ({
          key: step,
          label: ownerStepLabels[step] ?? 'Step',
        })),
      };
    }

    return null;
  };

  const renderProgressTracker = () => {
    const currentTrackerPage = getCurrentPage();
    const progressMeta = getProgressMeta(currentTrackerPage);
    if (!progressMeta) return null;

    const completedSteps = progressMeta.current - 1;

    return (
      <motion.div
        className="mt-6 mb-6 w-full max-w-full"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <div className="relative">
          <motion.div
            className="absolute inset-x-0 top-6 z-0 h-1 rounded-full bg-slate-200"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
          <div ref={progressTrackerRef} className="relative z-10 flex min-w-full gap-6 overflow-x-auto scrollbar-hidden scroll-smooth snap-x snap-mandatory px-2 py-1 sm:px-0">
            {progressMeta.steps.map((step, index) => {
              const stepNumber = index + 1;
              const isCompleted = stepNumber < progressMeta.current;
              const isCurrent = stepNumber === progressMeta.current;
              return (
                <motion.div
                  key={step.key}
                  data-step-index={index}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, ease: 'easeOut', delay: index * 0.02 }}
                  className="relative flex min-w-[6.5rem] flex-col items-center text-center snap-center"
                >
                  <motion.div
                    layout
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 ${isCompleted || isCurrent ? 'border-[#662E91]' : 'border-slate-300'} ${isCompleted ? 'bg-[#662E91] text-white' : isCurrent ? 'bg-white text-[#662E91]' : 'bg-white text-slate-500'}`}
                    animate={{ scale: isCurrent ? 1.05 : 1 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  >
                    {isCompleted ? <Check className="h-5 w-5" /> : <span className="text-sm font-semibold">{stepNumber}</span>}
                  </motion.div>
                  <motion.p
                    layout
                    className={`mt-3 text-xs leading-5 ${isCurrent ? 'font-semibold text-[#662E91]' : 'text-slate-500'}`}
                  >
                    {step.label}
                  </motion.p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    );
  };

  useEffect(() => {
    const tracker = progressTrackerRef.current;
    if (!tracker) return;
    const currentTrackerPage = getCurrentPage();
    const currentStepIndex = Math.max(0, (getProgressMeta(currentTrackerPage)?.current ?? 1) - 1);
    if (currentStepIndex === lastTrackerStepIndexRef.current) {
      return;
    }
    lastTrackerStepIndexRef.current = currentStepIndex;

    const currentStep = tracker.querySelector(`[data-step-index="${currentStepIndex}"]`) as HTMLElement | null;
    if (currentStep) {
      currentStep.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [currentSlide, showBusinessPage, showBusinessAccountSelectionPage, showOwnerSetup, showOwnerIdentificationPage, showSouthAfricanIDPage, showPassportDetailsPage, showVisaWorkPermitPage, showBiometricsPage, showContactDetailsPage, showPersonalWelcomePage, showPersonalIdentificationPage, showPersonalSouthAfricanIDPage, showPersonalPassportDetailsPage, showPersonalBiometricsPage, showOTPPage, showLoginDetailsPage, showPersonalDetailsPage, showPersonalIncomePage, showPersonalAddressPage, showPersonalProofOfAddressPage, showDirectorsDetailsPage, showBusinessDetailsPage, showBusinessContactDetailsPage, showBusinessComplianceDocumentsPage, showSignatoryComplianceDocumentsPage, showUBOOwnershipPage, showUBOAgreementPage, showReviewPage, showTermsPage, showSuccessPage, showAuthorisedSignatoryPage]);

  useEffect(() => {
    if (!showOTPPage) return;
    const firstEmpty = otpInputRefs.current.find((input) => input && input.value === '');
    firstEmpty?.focus();
  }, [showOTPPage]);

  

  useEffect(() => {
    if (showUBOAgreementPage) {
      setUboAgreementConfirmed(false);
    }
  }, [showUBOAgreementPage]);

  useEffect(() => {
    if (showTermsPage) {
      setTermsAccepted(false);
    }
  }, [showTermsPage]);

  useEffect(() => {
    if (showTermsPage) {
      setTermsAccepted(false);
    }
  }, [showTermsPage]);

  const saveProgress = () => {
    const savedAt = Date.now();
    const progress = {
      savedAt,
      page: getCurrentPage(),
      onboardingFlowType,
      selectedPersonalIdentificationType,
      personalAccountType,
      selectedIdentificationType,
      ownerIDNumber,
      ownerIDProofFileNames,
      passportNumber,
      passportProofFileNames,
      visaFileNames,
      permitFileNames,
      contactCellNumber,
      contactEmailAddress,
      contactPreference,
      personalFullName,
      personalDateOfBirth,
      personalTitle,
      personalGender,
      personalIncomeBracket,
      personalSourceOfIncome,
      personalStreetNumber,
      personalStreetName,
      personalSuburb,
      personalCity,
      personalProvince,
      personalPostalCode,
      personalCountry,
      personalProofAddressFileNames,
      loginUsername,
      directorFirstName,
      directorSurname,
      directorFullName: [directorFirstName, directorSurname].filter(Boolean).join(' '),
      directorIDNumber,
      directorDOB,
      directorTitle,
      directorGender,
      directorTaxCountry,
      signatoryFirstName,
      signatorySurname,
      signatoryFullName,
      signatoryIdNumber,
      signatoryDateOfBirth,
      signatoryContactNumber,
      signatoryAlternateContactNumber,
      signatoryEmail,
      signatoryResidentialAddress,
      signatoryAddressType,
      signatoryStreetNumber,
      signatoryStreetName,
      signatoryCity,
      signatoryProvince,
      signatoryPosition,
      signatoryTitle,
      signatoryGender,
      signatoryTaxResidentIn,
      signatoryList,
      otpDigits,
    };
    localStorage.setItem('enlUserDashboardProgress', JSON.stringify(progress));
    setSavedProgressExpiryLabel(getExpiryLabel(savedAt));
    setSaveStatus('Progress saved.');
    setHasSavedProgress(true);
    setShowSaveForLaterModal(true);
  };

  const renderSaveForLater = () => (
    <div className="mt-6 text-center text-xs text-slate-400">
          Need more time?{' '} 
          <button type="button" onClick={saveProgress} className="font-semibold text-[#6D28D9]"> 
            Save For Later 
          </button> 
          {saveStatus && <p className="mt-2 text-xs text-emerald-600">{saveStatus}</p>} 
    </div>
  );

  const resetAllPageStates = () => {
    setShowOwnerSetup(false);
    setShowOwnerIdentificationPage(false);
    setShowSouthAfricanIDPage(false);
    setShowPassportDetailsPage(false);
    setShowVisaWorkPermitPage(false);
    setShowBiometricsPage(false);
    setShowPersonalWelcomePage(false);
    setShowPersonalIdentificationPage(false);
    setShowPersonalSouthAfricanIDPage(false);
    setShowPersonalPassportDetailsPage(false);
    setShowPersonalBiometricsPage(false);
    setOnboardingFlowType(null);
    setSelectedPersonalIdentificationType('id');
    setPersonalAccountType('becha');
    setShowContactDetailsPage(false);
    setShowOTPPage(false);
    setShowLoginDetailsPage(false);
    setShowPersonalDetailsPage(false);
    setShowPersonalIncomePage(false);
    setShowPersonalAddressPage(false);
    setShowPersonalProofOfAddressPage(false);
    setPersonalProofAddressFiles([]);
    setPersonalProofAddressFileNames([]);
    setShowDirectorsDetailsPage(false);
    setShowBusinessPage(false);
    setShowBusinessDetailsPage(false);
    setShowBusinessContactDetailsPage(false);
    setShowBusinessComplianceDocumentsPage(false);
    setShowSignatoryComplianceDocumentsPage(false);
    setShowUBOOwnershipPage(false);
    setShowUBOAgreementPage(false);
    setShowReviewPage(false);
    setShowTermsPage(false);
    setShowSuccessPage(false);
    setShowAuthorisedSignatoryPage(false);
    setShowCloseCorporationCreatePage(false);
    setSoleProprietorView(false);
  };

  const clearAllPageFlags = () => {
    setShowOwnerSetup(false);
    setShowOwnerIdentificationPage(false);
    setShowSouthAfricanIDPage(false);
    setShowPassportDetailsPage(false);
    setShowVisaWorkPermitPage(false);
    setShowBiometricsPage(false);
    setShowPersonalWelcomePage(false);
    setShowPersonalIdentificationPage(false);
    setShowPersonalSouthAfricanIDPage(false);
    setShowPersonalPassportDetailsPage(false);
    setShowPersonalBiometricsPage(false);
    setShowContactDetailsPage(false);
    setShowOTPPage(false);
    setShowLoginDetailsPage(false);
    setShowPersonalDetailsPage(false);
    setShowPersonalIncomePage(false);
    setShowPersonalAddressPage(false);
    setShowPersonalProofOfAddressPage(false);
    setShowDirectorsDetailsPage(false);
    setShowBusinessPage(false);
    setShowBusinessDetailsPage(false);
    setShowBusinessContactDetailsPage(false);
    setShowBusinessComplianceDocumentsPage(false);
    setShowSignatoryComplianceDocumentsPage(false);
    setShowUBOOwnershipPage(false);
    setShowUBOAgreementPage(false);
    setShowReviewPage(false);
    setShowTermsPage(false);
    setShowSuccessPage(false);
    setShowAuthorisedSignatoryPage(false);
    setShowCloseCorporationCreatePage(false);
    setSoleProprietorView(false);
  };

  // File removal handlers
  const removePersonalProofAddressFile = (index: number) => {
    setPersonalProofAddressFiles((prev) => prev.filter((_, i) => i !== index));
    setPersonalProofAddressFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessProofAddressFile = (index: number) => {
    setBusinessProofAddressFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessProofAddressFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessTaxExemptionLetterFile = (index: number) => {
    setBusinessTaxExemptionLetterFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessTaxExemptionLetterFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessSocialServicesRegistrationFile = (index: number) => {
    setBusinessSocialServicesRegistrationFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessSocialServicesRegistrationFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessTaxExemptionDocumentFile = (index: number) => {
    setBusinessTaxExemptionDocumentFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessTaxExemptionDocumentFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessConstitutionDocumentFile = (index: number) => {
    setBusinessConstitutionDocumentFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessConstitutionDocumentFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessCKCertificateFile = (index: number) => {
    setBusinessCKCertificateFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessCKCertificateFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessTaxClearanceFile = (index: number) => {
    setBusinessTaxClearanceFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessTaxClearanceFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessMOIFile = (index: number) => {
    setBusinessMOIFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessMOIFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeBusinessUBOMandateFile = (index: number) => {
    setBusinessUBOMandateFiles((prev) => prev.filter((_, i) => i !== index));
    setBusinessUBOMandateFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeSignatoryProofIdentityFile = (index: number) => {
    setSignatoryProofIdentityFiles((prev) => prev.filter((_, i) => i !== index));
    setSignatoryProofIdentityFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeSignatoryWorkPermitFile = (index: number) => {
    setSignatoryWorkPermitFiles((prev) => prev.filter((_, i) => i !== index));
    setSignatoryWorkPermitFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeSignatoryProofAddressFile = (index: number) => {
    setSignatoryProofAddressFiles((prev) => prev.filter((_, i) => i !== index));
    setSignatoryProofAddressFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeOwnerIDProofFile = (index: number) => {
    setOwnerIDProofFiles((prev) => prev.filter((_, i) => i !== index));
    setOwnerIDProofFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeOwnerPassportProofFile = (index: number) => {
    setPassportProofFiles((prev) => prev.filter((_, i) => i !== index));
    setPassportProofFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeOwnerVisaFile = (index: number) => {
    setVisaFiles((prev) => prev.filter((_, i) => i !== index));
    setVisaFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const removeOwnerPermitFile = (index: number) => {
    setPermitFiles((prev) => prev.filter((_, i) => i !== index));
    setPermitFileNames((prev) => prev.filter((_, i) => i !== index));
  };

  const setPageFromSavedProgress = (page: string) => {
    resetAllPageStates();
    switch (page) {
      case 'loginDetails':
        setShowLoginDetailsPage(true);
        break;
      case 'directorsDetails':
        setShowDirectorsDetailsPage(true);
        break;
      case 'otp':
        setShowOTPPage(true);
        break;
      case 'contactDetails':
        setShowContactDetailsPage(true);
        break;
      case 'biometrics':
        setShowBiometricsPage(true);
        break;
      case 'visaWorkPermit':
        setShowVisaWorkPermitPage(true);
        break;
      case 'passportDetails':
        setShowPassportDetailsPage(true);
        break;
      case 'southAfricanID':
        setShowSouthAfricanIDPage(true);
        break;
      case 'ownerIdentification':
        setShowOwnerIdentificationPage(true);
        break;
      case 'home':
      case 'ownerSetup':
        setShowOwnerSetup(true);
        break;
      case 'business':
        setShowBusinessPage(true);
        break;
      case 'businessDetails':
        setShowBusinessDetailsPage(true);
        break;
      case 'businessContactDetails':
        setShowBusinessContactDetailsPage(true);
        break;
      case 'businessComplianceDocuments':
        setShowBusinessComplianceDocumentsPage(true);
        break;
      case 'signatoryComplianceDocuments':
        setShowSignatoryComplianceDocumentsPage(true);
        break;
      case 'uboOwnership':
        setShowUBOOwnershipPage(true);
        break;
      case 'uboAgreement':
        setShowUBOAgreementPage(true);
        break;
      case 'review':
        setShowReviewPage(true);
        break;
      case 'terms':
        setShowTermsPage(true);
        break;
      case 'success':
        setShowSuccessPage(true);
        break;
      case 'personalWelcome':
        setOnboardingFlowType('personal');
        setShowPersonalWelcomePage(true);
        break;
      case 'personalIdentification':
        setOnboardingFlowType('personal');
        setShowPersonalIdentificationPage(true);
        break;
      case 'personalSouthAfricanID':
        setOnboardingFlowType('personal');
        setShowPersonalSouthAfricanIDPage(true);
        break;
      case 'personalPassportDetails':
        setOnboardingFlowType('personal');
        setShowPersonalPassportDetailsPage(true);
        break;
      case 'personalBiometrics':
        setOnboardingFlowType('personal');
        setShowPersonalBiometricsPage(true);
        break;
      case 'personalDetails':
        setOnboardingFlowType('personal');
        setShowPersonalDetailsPage(true);
        break;
      case 'personalIncome':
        setOnboardingFlowType('personal');
        setShowPersonalIncomePage(true);
        break;
      case 'personalAddress':
        setOnboardingFlowType('personal');
        setShowPersonalAddressPage(true);
        break;
      case 'personalProofOfAddress':
        setOnboardingFlowType('personal');
        setShowPersonalProofOfAddressPage(true);
        break;
      case 'authorisedSignatory':
        // Redirect pusha/sole-proprietor flows directly to Terms (no UBO or authorised signatory needed)
        if (selectedBusinessType === 'sole-proprietor' || selectedSoleAccount === 'pusha') {
          clearAllPageFlags();
          setShowTermsPage(true);
        } else {
          setShowAuthorisedSignatoryPage(true);
        }
        break;
      default:
        break;
    }
  };

  const loadSavedProgress = () => {
    const savedProgress = localStorage.getItem('enlUserDashboardProgress');
    if (!savedProgress) return;

    try {
      const progress = JSON.parse(savedProgress) as any;
      setOnboardingFlowType(progress.onboardingFlowType ?? null);
      setSelectedPersonalIdentificationType(progress.selectedPersonalIdentificationType ?? 'id');
      setPersonalAccountType(progress.personalAccountType ?? 'becha');
      setSelectedIdentificationType(progress.selectedIdentificationType ?? null);
      setOwnerIDNumber(progress.ownerIDNumber ?? '');
      setOwnerIDProofFileNames(progress.ownerIDProofFileNames ?? []);
      setPassportNumber(progress.passportNumber ?? '');
      setPassportProofFileNames(progress.passportProofFileNames ?? []);
      setVisaFileNames(progress.visaFileNames ?? []);
      setPermitFileNames(progress.permitFileNames ?? []);
      setContactCellNumber(progress.contactCellNumber ?? '');
      setContactEmailAddress(progress.contactEmailAddress ?? '');
      setContactPreference(progress.contactPreference ?? '');
      setPersonalFullName(progress.personalFullName ?? '');
      setPersonalDateOfBirth(progress.personalDateOfBirth ?? '');
      setPersonalTitle(progress.personalTitle ?? '');
      setPersonalGender(progress.personalGender ?? '');
      
      setPersonalIncomeBracket(progress.personalIncomeBracket ?? '');
      setPersonalSourceOfIncome(progress.personalSourceOfIncome ?? '');
      setPersonalStreetNumber(progress.personalStreetNumber ?? '');
      setPersonalStreetName(progress.personalStreetName ?? '');
      setPersonalSuburb(progress.personalSuburb ?? '');
      setPersonalCity(progress.personalCity ?? '');
      setPersonalProvince(progress.personalProvince ?? '');
      setPersonalPostalCode(progress.personalPostalCode ?? '');
      setPersonalCountry(progress.personalCountry ?? 'South Africa');
      setPersonalProofAddressFileNames(progress.personalProofAddressFileNames ?? []);
      setLoginUsername(progress.loginUsername ?? '');
      setDirectorFullName(progress.directorFullName ?? '');
      setDirectorIDNumber(progress.directorIDNumber ?? '');
      setDirectorDOB(progress.directorDOB ?? '');
      setDirectorTitle(progress.directorTitle ?? '');
      setDirectorGender(progress.directorGender ?? '');
      setDirectorTaxCountry(progress.directorTaxCountry ?? '');
      const savedDirectorFirstName = progress.directorFirstName ?? '';
      const savedDirectorSurname = progress.directorSurname ?? '';
      if (savedDirectorFirstName || savedDirectorSurname) {
        setDirectorFirstName(savedDirectorFirstName);
        setDirectorSurname(savedDirectorSurname);
      } else if (progress.directorFullName) {
        const nameParts = String(progress.directorFullName).trim().split(/\s+/);
        setDirectorFirstName(nameParts[0] ?? '');
        setDirectorSurname(nameParts[nameParts.length - 1] ?? '');
      } else {
        setDirectorFirstName('');
        setDirectorSurname('');
      }
      setSignatoryFirstName(progress.signatoryFirstName ?? '');
      setSignatorySurname(progress.signatorySurname ?? '');
      setSignatoryFullName(progress.signatoryFullName ?? '');
      setSignatoryIdNumber(progress.signatoryIdNumber ?? '');
      setSignatoryDateOfBirth(progress.signatoryDateOfBirth ?? '');
      setSignatoryContactNumber(progress.signatoryContactNumber ?? '');
      setSignatoryAlternateContactNumber(progress.signatoryAlternateContactNumber ?? '');
      setSignatoryEmail(progress.signatoryEmail ?? '');
      setSignatoryResidentialAddress(progress.signatoryResidentialAddress ?? '');
      setSignatoryAddressType(progress.signatoryAddressType ?? 'House');
      setSignatoryStreetNumber(progress.signatoryStreetNumber ?? '');
      setSignatoryStreetName(progress.signatoryStreetName ?? '');
      setSignatoryCity(progress.signatoryCity ?? '');
      setSignatoryProvince(progress.signatoryProvince ?? '');
      setSignatoryPosition(progress.signatoryPosition ?? '');
      setSignatoryTitle(progress.signatoryTitle ?? '');
      setSignatoryGender(progress.signatoryGender ?? '');
      setSignatoryTaxResidentIn(progress.signatoryTaxResidentIn ?? '');
      setSignatoryList(progress.signatoryList ?? []);
      setOtpDigits(progress.otpDigits?.slice(0, OTP_LENGTH) ?? Array(OTP_LENGTH).fill(''));
      if (progress.savedAt) {
        setSavedProgressExpiryLabel(getExpiryLabel(Number(progress.savedAt)));
      }
      setPageFromSavedProgress(progress.page ?? 'home');
      setShowResumeModal(false);
    } catch (error) {
      console.error('Failed to load saved progress', error);
      setShowResumeModal(false);
    }
  };

  const handleStartFresh = () => {
    localStorage.removeItem('enlUserDashboardProgress');
    setHasSavedProgress(false);
    setShowResumeModal(false);
    setShowSaveForLaterModal(false);
    setSaveStatus('');
    resetAllPageStates();
  };

  const renderResumeModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="w-full max-w-lg rounded-[24px] bg-white p-8 shadow-2xl">
        <div className="space-y-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F3E8FF] text-[#6D28D9]">
            <ThumbsUp className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-semibold text-slate-900">Welcome Back</h2>
          <p className="mx-auto max-w-xl text-sm leading-6 text-slate-600">
            We found your saved application progress. Would you like to continue where you left off?
          </p>
          <div className="rounded-[20px] border border-slate-200 bg-slate-50 p-5 text-left">
            <p className="text-sm text-slate-500">Your progress will expire in</p>
            <p className="mt-2 text-2xl font-semibold text-[#662E91]">{savedProgressExpiryLabel}</p>
          </div>
          <div className="space-y-4">
            <button
              type="button"
              onClick={loadSavedProgress}
              className="inline-flex w-full items-center justify-center rounded-[13px] bg-[#662E91] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7d3aaa]"
            >
              Continue Application
            </button>
            <button
              type="button"
              onClick={handleStartFresh}
              className="inline-flex w-full items-center justify-center rounded-[13px] border border-[#662E91] bg-white px-6 py-3 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
            >
              Start Fresh
            </button>
          </div>
          <p className="text-xs text-slate-500">Starting fresh will delete your saved progress.</p>
        </div>
      </div>
    </div>
  );

  const renderSaveConfirmationModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="w-full max-w-sm rounded-[24px] bg-white p-8 shadow-2xl">
        <div className="space-y-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <span className="text-3xl">?</span>
          </div>
          <h2 className="text-2xl font-semibold text-slate-900">Progress saved!</h2>
          <p className="text-sm leading-6 text-slate-600">You can continue later.</p>
          <button
            type="button"
            onClick={() => setShowSaveForLaterModal(false)}
            className="inline-flex w-full items-center justify-center rounded-[13px] bg-[#662E91] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7d3aaa]"
          >
            Ok
          </button>
        </div>
      </div>
    </div>
  );

  if (showResumeModal) {
    return renderResumeModal();
  }

  if (showSaveForLaterModal) {
    return renderSaveConfirmationModal();
  }

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/png');
    setCapturedImage(dataUrl);
    // stop camera after capture
    stopCamera();
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    startCamera();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      showValidationAlert(INVALID_IMAGE_FILE_MESSAGE);
      return;
    }

    // Read file and convert to data URL
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setCapturedImage(dataUrl);
      stopCamera();
    };
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  if (soleProprietorView) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14 xl:px-16 2xl:px-20">
          <div className="relative w-full max-w-2xl lg:max-w-3xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 lg:p-16 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white/90 px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>

              <div className="mt-10 lg:mt-14">
                <div className="mb-10 lg:mb-14">
                  <h1 className="text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight text-[#662E91]">Welcome</h1>
                  <p className="mt-3 max-w-2xl text-sm lg:text-base text-[#8B8B8B]">
                    Please select the type of account you would like to open
                  </p>
                </div>

                <div className="space-y-6">
                  <button
                    type="button"
                    onClick={() => setSelectedSoleAccount('pusha')}
                    className={`w-full rounded-[13px] border px-6 py-6 text-left shadow-sm transition-all duration-300 ${selectedSoleAccount === 'pusha' ? 'border-violet-600 bg-violet-50 shadow-violet-200' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xl font-semibold text-slate-950">Pusha Account</p>
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                          Exclusively for sole proprietors with a turnover of R0 - R500 000 p.a.
                        </p>
                      </div>
                      <span className={`mt-1 h-6 w-6 rounded-full border-2 ${selectedSoleAccount === 'pusha' ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-transparent'}`} />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedSoleAccount('owner')}
                    className={`w-full rounded-[13px] border px-6 py-6 text-left shadow-sm transition-all duration-300 ${selectedSoleAccount === 'owner' ? 'border-violet-600 bg-violet-50 shadow-violet-200' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xl font-semibold text-slate-950">Owner Account</p>
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                          Suitable for businesses with a turnover of R0 - R60 Million p.a.
                        </p>
                      </div>
                      <span className={`mt-1 h-6 w-6 rounded-full border-2 ${selectedSoleAccount === 'owner' ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-transparent'}`} />
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (selectedSoleAccount === 'owner') {
                      setShowOwnerSetup(true);
                      setSoleProprietorView(false);
                    } else {
                      setSoleProprietorView(true);
                      setShowOwnerSetup(false);
                    }
                  }}
                  className="mt-10 w-full rounded-[13px] bg-[#662E91] px-6 py-4 lg:py-5 text-base lg:text-lg font-semibold text-white shadow-[0_16px_30px_rgba(102,46,145,0.16)] transition duration-200 hover:bg-[#7d3aaa]"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedSoleAccount === 'pusha' ? pushaImage : soleProprietorImage}
            alt={selectedSoleAccount === 'pusha' ? 'Pusha Account background' : 'Sole Proprietor background'}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Banking You for a Purpose</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Get Paid, No Delays</p>
                    <p className="mt-1 text-sm text-slate-200">Access your money instantly when it matters most.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">All-in-One Banking</p>
                    <p className="mt-1 text-sm text-slate-200">Everything you need, all in one place.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Stay in Control</p>
                    <p className="mt-1 text-sm text-slate-200">Track, manage, and understand your finances with ease.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Know Your Flow</p>
                    <p className="mt-1 text-sm text-slate-200">Know exactly where your money goes.</p>
                  </div>
                </div>
              </div>

            </div>
            <div className="absolute left-4 bottom-4 z-30">
              <SocialMediaFooter />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (closeCorporationView) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14 xl:px-16 2xl:px-20">
          <div className="relative w-full max-w-2xl lg:max-w-3xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 lg:p-16 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white/90 px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCloseCorporationView(false);
                    setShowBusinessPage(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-[13px] border border-[#662E91] bg-white/90 px-4 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              </div>

              <div className="mt-10 lg:mt-14">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight text-[#662E91]">Close Corporation Account Setup</h1>
                <p className="mt-4 max-w-2xl text-sm lg:text-base text-[#8B8B8B]">
                  Confirm the structure of your close corporation so we can recommend the right banking solution.
                </p>

                <div className="mt-8 space-y-5">
                  {[
                    'Your business is registered as a Close Corporation with CIPC.',
                    'Ownership is held by a small group of members who share decision-making.',
                    'Members have limited liability under close corporation rules.',
                    'You need a business account tailored for close corporation operations.',
                  ].map((item, index) => (
                    <div key={item} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A78BFA] bg-[#F5F3FF] text-sm font-semibold text-[#6D28D9]">
                        {index + 1}
                      </div>
                      <p className="text-sm leading-6 text-slate-600">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setCloseCorporationView(false);
                      setShowOwnerIdentificationPage(true);
                      setShowBusinessPage(false);
                      setSoleProprietorView(false);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCloseCorporationView(false);
                      setShowBusinessPage(false);
                      setSoleProprietorView(false);
                      setShowCloseCorporationCreatePage(false);
                    }}
                    className="w-full rounded-[13px] bg-[#662E91] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#7d3aaa]"
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-start justify-center overflow-hidden">
          <img
            ref={backgroundImageRef}
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-start justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Close Corporation</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Member-centric banking</p>
                    <p className="mt-1 text-sm text-slate-200">Open an account designed around your close corporation structure.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Simplified compliance</p>
                    <p className="mt-1 text-sm text-slate-200">Manage close corporation paperwork and banking in one place.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Trusted member protection</p>
                    <p className="mt-1 text-sm text-slate-200">Keep your close corporation finances secure and transparent.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showCloseCorporationCreatePage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Welcome</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  Please select the type of account you would like to open.
                </p>
              </div>

              <div className="mt-10 grid gap-6 lg:grid-cols-[1.8fr_0.2fr]">
                <div className="space-y-6">
                  <button
                    type="button"
                    onClick={() => setSelectedCloseAccount('owner')}
                    className={`w-full rounded-[13px] border p-6 text-left shadow-sm transition duration-300 ${selectedCloseAccount === 'owner' ? 'border-violet-600 bg-violet-50 shadow-[0_10px_30px_rgba(102,46,145,0.15)]' : 'border-[#E5E7EB] bg-white hover:border-[#D1B2FF] hover:bg-[#FAF5FF]'}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-2xl font-semibold text-slate-950">Owner Account</p>
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                          Suitable for businesses with a turnover of R0 - R60 Million p.a.
                        </p>
                      </div>
                      <span className={`h-6 w-6 rounded-full border ${selectedCloseAccount === 'owner' ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-transparent'}`} />
                    </div>
                    <div className="mt-4 flex justify-end">
                      <span className="text-sm font-semibold text-[#6B46C1] hover:text-[#4C1D95]">Learn More</span>
                    </div>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (selectedCloseAccount === 'owner') {
                    setShowCloseCorporationCreatePage(false);
                    setShowOwnerIdentificationPage(true);
                    setSelectedIdentificationType(null);
                  } else {
                    setShowCloseCorporationCreatePage(false);
                    setCloseCorporationView(true);
                  }
                }}
                disabled={!selectedCloseAccount}
                className={`mt-10 w-full rounded-[13px] px-8 py-4 text-base font-semibold transition ${selectedCloseAccount ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">{selectedBusinessTypeTitle}</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Business-ready banking</p>
                    <p className="mt-1 text-sm text-slate-200">{selectedBusinessType === 'private-company' ? 'Open an account tailored to your private company and shareholder structure.' : 'Open an account designed around your business structure.'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Structured compliance</p>
                    <p className="mt-1 text-sm text-slate-200">{selectedBusinessType === 'private-company' ? 'Get support for director, shareholder and company registration compliance.' : 'Manage compliance, documentation and banking together.'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Protected governance</p>
                    <p className="mt-1 text-sm text-slate-200">{selectedBusinessType === 'private-company' ? 'Keep your company finances secure while respecting ownership rules.' : 'Keep your business finances secure and transparent.'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showOwnerIdentificationPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">
                <div className="flex items-center gap-2">
                  <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Identification Type</h1>
                  {renderTooltip('Choose the ID document you will use for verification: South African ID or Passport')}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  Please select the type of identification document you have:
                </p>
              </div>

              <div className="mt-10 grid gap-6">
                <div className="space-y-6">
                  {[
                    {
                      id: 'id',
                      title: 'South African ID',
                      description: 'For South African citizens with a valid ID document.',
                    },
                    {
                      id: 'passport',
                      title: 'Passport',
                      description: 'For non-citizens with a valid passport, visa, or work permit.',
                    },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedIdentificationType(option.id as 'id' | 'passport')}
                      className={`w-full rounded-[13px] border p-6 text-left shadow-sm transition duration-300 ${selectedIdentificationType === option.id ? 'border-violet-600 bg-violet-50 shadow-[0_10px_30px_rgba(102,46,145,0.15)]' : 'border-[#E5E7EB] bg-white hover:border-[#D1B2FF] hover:bg-[#FAF5FF]'}`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-2xl font-semibold text-slate-950">{option.title}</p>
                          <p className="mt-3 text-sm leading-6 text-slate-500">{option.description}</p>
                        </div>
                        <span className={`h-6 w-6 rounded-full border ${selectedIdentificationType === option.id ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-transparent'}`} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowOwnerIdentificationPage(false);
                    if (selectedBusinessType === 'close-corporation' || selectedBusinessType === 'private-company') {
                      setShowCloseCorporationCreatePage(true);
                    } else if (selectedBusinessType === 'sole-proprietor') {
                      setShowOwnerSetup(true);
                    } else {
                      setShowBusinessPage(true);
                    }
                  }}
                  className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedIdentificationType === 'id') {
                      setShowOwnerIdentificationPage(false);
                      setShowSouthAfricanIDPage(true);
                    } else if (selectedIdentificationType === 'passport') {
                      setShowOwnerIdentificationPage(false);
                      setShowPassportDetailsPage(true);
                    } else {
                      setShowOwnerIdentificationPage(false);
                      setShowBusinessPage(true);
                    }
                  }}
                  disabled={!selectedIdentificationType}
                  className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${selectedIdentificationType ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                >
                  Next
                </button>
              </div>
              {renderSaveForLater()}
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">{selectedBusinessTypeTitle}</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Get Paid, No Delays</p>
                    <p className="mt-1 text-sm text-slate-200">Access your money instantly when it matters most.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">All-in-One Banking</p>
                    <p className="mt-1 text-sm text-slate-200">Everything you need, all in one place.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Stay in Control</p>
                    <p className="mt-1 text-sm text-slate-200">Track, manage, and understand your finances with ease.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Know Your Flow</p>
                    <p className="mt-1 text-sm text-slate-200">Know exactly where your money goes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showSouthAfricanIDPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">
                <div className="flex items-center gap-2">
                  <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">South African ID Details</h1>
                  {renderTooltip('Enter your South African ID number exactly as shown on the ID document')}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  Enter your ID number and upload proof of ID to continue.
                </p>
              </div>

              <div className="mt-10 space-y-8" onBlur={handleFormBlurCapture}>
                <div>
                  <label htmlFor="idNumber" className="mb-3 block text-sm font-medium text-slate-700">
                    Enter ID Number <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="idNumber"
                    type="text"
                    value={ownerIDNumber}
                    onChange={(event) => {
                      const raw = event.target.value;
                      const cleaned = raw.replace(/\D/g, '');
                      setOwnerIDNumber(cleaned);
                      setDirectorIDNumber(cleaned);
                      const parsedDOB = parseDOBFromSAID(cleaned);
                      setDirectorDOB(parsedDOB);
                      setDirectorPrefilledFromID(Boolean(parsedDOB));
                    }}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter ID Number"
                  />
                </div>

                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <p className="text-lg font-semibold text-slate-950">Upload Proof of ID</p>
                    {renderTooltip('(upload back and front of your ID)')}
                  </div>
                  <label htmlFor="idProof" className="file-drop">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="space-y-2 text-sm text-slate-600">
                      <p className="font-semibold text-slate-950">Drag & Drop or choose files to upload</p>
                      <p className="text-xs text-slate-500">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="idProof"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setOwnerIDProofFiles(files);
                        setOwnerIDProofFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>

                  <FileUploadDisplay files={ownerIDProofFiles} onRemove={removeOwnerIDProofFile} />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSouthAfricanIDPage(false);
                      setShowOwnerIdentificationPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSouthAfricanIDPage(false);
                      setSelectedIdentificationType('id');
                      setShowBiometricsPage(true);
                      setDirectorsPageSource('id');
                    }}
                    disabled={!ownerIDNumber || ownerIDProofFiles.length === 0}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${ownerIDNumber && ownerIDProofFiles.length > 0 ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
                {renderMissingFieldAlert()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">South African ID</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Upload ID safely</p>
                    <p className="mt-1 text-sm text-slate-200">Securely upload your ID documentation for verification.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Quick verification</p>
                    <p className="mt-1 text-sm text-slate-200">We verify your document quickly so you can proceed without delay.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Protect your data</p>
                    <p className="mt-1 text-sm text-slate-200">Your ID files are protected and handled following best practices.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showPersonalSouthAfricanIDPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">South African ID Details</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Enter your ID number and upload proof of ID to continue.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div>
                  <label htmlFor="personalIdNumber" className="mb-3 block text-sm font-medium text-slate-700">Enter ID Number <span className="text-[#C2410C]">*</span></label>
                  <input
                    id="personalIdNumber"
                    type="text"
                    value={ownerIDNumber}
                    onChange={(event) => setOwnerIDNumber(event.target.value.replace(/\D/g, ''))}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter ID Number"
                  />
                </div>

                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <p className="text-lg font-semibold text-slate-950">Upload Proof of ID</p>
                    {renderTooltip('(upload back and front of your ID)')}
                  </div>
                  <label htmlFor="personalIdProof" className="file-drop">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="space-y-2 text-sm text-slate-600">
                      <p className="font-semibold text-slate-950">Drag & Drop or choose files to upload</p>
                      <p className="text-xs text-slate-500">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="personalIdProof"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setOwnerIDProofFiles(files);
                        setOwnerIDProofFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>

                  <FileUploadDisplay files={ownerIDProofFiles} onRemove={removeOwnerIDProofFile} />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => { setShowPersonalSouthAfricanIDPage(false); setShowPersonalIdentificationPage(true); }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowPersonalSouthAfricanIDPage(false); setShowPersonalBiometricsPage(true); setSelectedPersonalIdentificationType('id'); }}
                    disabled={!ownerIDNumber || ownerIDProofFiles.length === 0}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${ownerIDNumber && ownerIDProofFiles.length > 0 ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </div>
    );
  }

  if (showPersonalPassportDetailsPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Passport Details</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Enter your passport number and upload proof of your passport to continue.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="passportNumber" className="block text-sm font-medium text-slate-700">Passport Number <span className="text-[#C2410C]">*</span></label>
                    {renderTooltip('Enter the passport number exactly as shown on the document')}
                  </div>
                  <input
                    id="passportNumber"
                    type="text"
                    value={passportNumber}
                    onChange={(event) => setPassportNumber(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter passport number"
                  />
                </div>

                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <p className="text-lg font-semibold text-slate-950">Upload Proof of Passport</p>
                    {renderTooltip('Upload a clear photo or PDF of the passport photo page (JPEG, PNG or PDF)')}
                  </div>
                  <label htmlFor="passportProof" className="file-drop">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="space-y-2 text-sm text-slate-600">
                      <p className="font-semibold text-slate-950">Drag & Drop or choose files to upload</p>
                      <p className="text-xs text-slate-500">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="passportProof"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setPassportProofFiles(files);
                        setPassportProofFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>

                  <FileUploadDisplay files={passportProofFiles} onRemove={removeOwnerPassportProofFile} />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => { setShowPersonalPassportDetailsPage(false); setShowPersonalIdentificationPage(true); }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowPersonalPassportDetailsPage(false); setShowPersonalBiometricsPage(true); setSelectedPersonalIdentificationType('passport'); }}
                    disabled={!passportNumber || passportProofFiles.length === 0}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${passportNumber && passportProofFiles.length > 0 ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </div>
    );
  }

  if (showPersonalIdentificationPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Identification Type</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Please select the type of identification document you have:</p>
              </div>

              <div className="mt-10 grid gap-6">
                <div className="space-y-6">
                  {[{ id: 'id', title: 'South African ID', description: 'For South African citizens with a valid ID document.' }, { id: 'passport', title: 'Passport', description: 'For non-citizens with a valid passport, visa, or work permit.' }].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedPersonalIdentificationType(option.id as 'id' | 'passport')}
                      className={`w-full rounded-[13px] border p-6 text-left shadow-sm transition duration-300 ${selectedPersonalIdentificationType === option.id ? 'border-violet-600 bg-violet-50 shadow-[0_10px_30px_rgba(102,46,145,0.15)]' : 'border-[#E5E7EB] bg-white hover:border-[#D1B2FF] hover:bg-[#FAF5FF]'}`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-2xl font-semibold text-slate-950">{option.title}</p>
                          <p className="mt-3 text-sm leading-6 text-slate-500">{option.description}</p>
                        </div>
                        <span className={`h-6 w-6 rounded-full border ${selectedPersonalIdentificationType === option.id ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-transparent'}`} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => { setShowPersonalIdentificationPage(false); setShowPersonalWelcomePage(true); }}
                  className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedPersonalIdentificationType === 'id') {
                      setShowPersonalIdentificationPage(false);
                      setShowPersonalSouthAfricanIDPage(true);
                    } else {
                      setShowPersonalIdentificationPage(false);
                      setShowPersonalPassportDetailsPage(true);
                    }
                  }}
                  disabled={!selectedPersonalIdentificationType}
                  className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${selectedPersonalIdentificationType ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                >
                  Next
                </button>
              </div>
              {renderSaveForLater()}
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </div>
    );
  }

  if (showPassportDetailsPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Passport Details</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Enter your passport number and upload proof to continue.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div>
                  <label htmlFor="passportNumber" className="mb-3 block text-sm font-medium text-slate-700">
                    Enter Passport Number <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="passportNumber"
                    type="text"
                    value={passportNumber}
                    onChange={(event) => setPassportNumber(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter Passport Number"
                  />
                </div>

                <div>
                  <p className="mb-4 text-lg font-semibold text-slate-950">Upload Passport Proof</p>
                  <label htmlFor="passportProof" className="file-drop">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="space-y-2 text-sm text-slate-600">
                      <p className="font-semibold text-slate-950">Drag & Drop or choose files to upload</p>
                      <p className="text-xs text-slate-500">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="passportProof"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setPassportProofFiles(files);
                        setPassportProofFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>
                  <FileUploadDisplay files={passportProofFiles} onRemove={removeOwnerPassportProofFile} />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPassportDetailsPage(false);
                      setShowOwnerIdentificationPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPassportDetailsPage(false);
                      setShowVisaWorkPermitPage(true);
                    }}
                    disabled={!passportNumber || passportProofFiles.length === 0}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${passportNumber && passportProofFiles.length > 0 ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Passport</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Upload securely</p>
                    <p className="mt-1 text-sm text-slate-200">Provide a clear passport image for verification.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Fast verification</p>
                    <p className="mt-1 text-sm text-slate-200">We process passport checks quickly so you can proceed.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Protected data</p>
                    <p className="mt-1 text-sm text-slate-200">Your documents are stored and handled securely.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showVisaWorkPermitPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Visa/ Work Permit</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Upload your visa (required) and permit (optional) documents to continue.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div>
                  <p className="mb-4 text-lg font-semibold text-slate-950">Upload Visa</p>
                  <label htmlFor="visaUpload" className="file-drop">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="space-y-2 text-sm text-slate-600">
                      <p className="font-semibold text-slate-950">Drag & Drop or choose files to upload</p>
                      <p className="text-xs text-slate-500">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="visaUpload"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setVisaFiles(files);
                        setVisaFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>
                  <FileUploadDisplay files={visaFiles} onRemove={removeOwnerVisaFile} />
                </div>

                <div>
                  <p className="mb-4 text-lg font-semibold text-slate-950">Upload Permit (optional)</p>
                  <label htmlFor="permitUpload" className="file-drop">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="space-y-2 text-sm text-slate-600">
                      <p className="font-semibold text-slate-950">Drag & Drop or choose files to upload</p>
                      <p className="text-xs text-slate-500">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="permitUpload"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setPermitFiles(files);
                        setPermitFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>
                  <FileUploadDisplay files={permitFiles} onRemove={removeOwnerPermitFile} />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowVisaWorkPermitPage(false);
                      setShowPassportDetailsPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowVisaWorkPermitPage(false);
                      setShowBiometricsPage(true);
                    }}
                    disabled={visaFiles.length === 0}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${visaFiles.length > 0 ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Visa & Permit</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Prepare documents</p>
                    <p className="mt-1 text-sm text-slate-200">Ensure your visa and permit scans are clear and legible.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Fast processing</p>
                    <p className="mt-1 text-sm text-slate-200">We quickly verify permits so you can get on with your day.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Secure handling</p>
                    <p className="mt-1 text-sm text-slate-200">Your documents are treated confidentially and securely.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showBiometricsPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Facial Biometrics</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">For security purposes, we need to verify your identity with a selfie photo. Make sure your face is clearly visible and avoid hats and glasses if possible.</p>
              </div>

                <div className="mt-10">
                <div className="mb-4 flex items-center gap-2">
                  <p className="text-lg font-semibold text-slate-950">Capture</p>
                  {renderTooltip('Position your face clearly in the frame; avoid hats, glasses and strong backlight')}
                </div>
                <div className="rounded-[13px] border-2 border-dashed border-[#C4B5FD] bg-[#F8F5FF] p-4 text-center">
                  {!capturedImage ? (
                    <div>
                      <div className="mx-auto mb-4 h-[240px] sm:h-[320px] md:h-[360px] max-w-[320px] sm:max-w-[480px] w-full overflow-hidden rounded-md bg-black">
                        <video ref={videoRef} className="h-full w-full object-cover" />
                        <canvas ref={canvasRef} className="hidden" />
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        {!isCameraActive ? (
                          <>
                            <button
                              type="button"
                              onClick={startCamera}
                              className="rounded-[13px] bg-[#6D28D9] px-6 py-3 text-white hover:bg-[#7d3aaa] transition-colors"
                            >
                              Open Camera
                            </button>
                            <span className="text-[#8B8B8B] text-sm">or</span>
                            <button
                              type="button"
                              onClick={triggerFileInput}
                              className="rounded-[13px] border-2 border-[#6D28D9] px-6 py-3 text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors"
                            >
                              Upload Picture
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={takePhoto}
                            className="rounded-[13px] bg-[#6D28D9] px-6 py-3 text-white hover:bg-[#7d3aaa] transition-colors"
                          >
                            Take Photo
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="mx-auto mb-4 h-[240px] sm:h-[320px] md:h-[360px] max-w-[320px] sm:max-w-[480px] w-full overflow-hidden rounded-md bg-white">
                        <img src={capturedImage} alt="Captured selfie" className="h-full w-full object-cover" />
                      </div>
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button type="button" onClick={retakePhoto} className="rounded-[13px] border border-[#6D28D9] px-6 py-3 text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors">Retake Selfie</button>
                        <button type="button" onClick={triggerFileInput} className="rounded-[13px] border border-[#6D28D9] px-6 py-3 text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors">Upload Different Photo</button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowBiometricsPage(false);
                      if (directorsPageSource === 'login') {
                        setShowLoginDetailsPage(true);
                      } else if (selectedIdentificationType === 'id') {
                        setShowSouthAfricanIDPage(true);
                      } else {
                        setShowPassportDetailsPage(true);
                      }
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowBiometricsPage(false);
                      setShowContactDetailsPage(true);
                    }}
                    disabled={!capturedImage}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${capturedImage ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Facial Biometrics</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Clean capture</p>
                    <p className="mt-1 text-sm text-slate-200">Take a sharp selfie with good lighting and a clear view of your face.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Secure verification</p>
                    <p className="mt-1 text-sm text-slate-200">Your selfie is used only for identity validation during onboarding.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Protected data</p>
                    <p className="mt-1 text-sm text-slate-200">Your biometric data is handled securely and kept private.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showPersonalBiometricsPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Facial Biometrics</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">For security purposes, we need to verify your identity with a selfie photo. Make sure your face is clearly visible and avoid hats and glasses if possible.</p>
              </div>

              <div className="mt-10">
                <p className="mb-4 text-lg font-semibold text-slate-950">Capture</p>
                <div className="rounded-[13px] border-2 border-dashed border-[#C4B5FD] bg-[#F8F5FF] p-4 text-center">
                  {!capturedImage ? (
                    <div>
                      <div className="mx-auto mb-4 h-[360px] max-w-[480px] w-full overflow-hidden rounded-md bg-black">
                        <video ref={videoRef} className="h-full w-full object-cover" />
                        <canvas ref={canvasRef} className="hidden" />
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        {!isCameraActive ? (
                          <button type="button" onClick={startCamera} className="rounded-[13px] bg-[#6D28D9] px-6 py-3 text-white hover:bg-[#7d3aaa] transition-colors">Open Camera</button>
                        ) : (
                          <button type="button" onClick={takePhoto} className="rounded-[13px] bg-[#6D28D9] px-6 py-3 text-white hover:bg-[#7d3aaa] transition-colors">Take Photo</button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="mx-auto mb-4 h-[240px] sm:h-[320px] md:h-[360px] max-w-[320px] sm:max-w-[480px] w-full overflow-hidden rounded-md bg-white">
                        <img src={capturedImage} alt="Captured selfie" className="h-full w-full object-cover" />
                      </div>
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button type="button" onClick={retakePhoto} className="rounded-[13px] border border-[#6D28D9] px-6 py-3 text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors">Retake Selfie</button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => { setShowPersonalBiometricsPage(false); setShowPersonalSouthAfricanIDPage(true); }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowPersonalBiometricsPage(false); setShowContactDetailsPage(true); }}
                    disabled={!capturedImage}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${capturedImage ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </div>
    );
  }

  if (showContactDetailsPage) {
    const contactNumberValid = isValidPhoneNumber(contactCellNumber, contactCountryDialCode);
    const contactEmailValid = isValidEmail(contactEmailAddress);
    const canContinue = contactNumberValid && contactEmailValid && contactPreference;
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Enter Your Contact Details</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Share your preferred contact details so we can keep you updated about your application.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Enter Cell Number <span className="text-[#C2410C]">*</span>
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <label htmlFor="contactCountryCode" className="block text-sm font-medium text-slate-700">
                          Country Code
                        </label>
                      </div>
                      <select
                        id="contactCountryCode"
                        value={contactCountryDialCode}
                        onChange={(event) => setContactCountryDialCode(event.target.value)}
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      >
                        {phoneCountryOptions.map((option) => (
                          <option key={option.dialCode} value={option.dialCode}>
                            {option.dialCode}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contactCell" className="mb-3 block text-sm font-medium text-slate-700 invisible">Phone</label>
                      <input
                        id="contactCell"
                        type="tel"
                        value={contactCellNumber}
                        onChange={(event) => setContactCellNumber(cleanNumericInput(event.target.value))}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder={`Enter ${getPhoneDigitsForCountry(contactCountryDialCode)} digit number`}
                        onBlur={() => { if (contactCellNumber.trim() === '' || !isValidPhoneNumber(contactCellNumber, contactCountryDialCode)) { setFieldErrors({...fieldErrors, contactCell: 'Valid cell number required'}); } else { setFieldErrors({...fieldErrors, contactCell: undefined}); } }}
                      />
                      {fieldErrors['contactCell'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['contactCell']}</p>
                      )}
                    </div>
                  </div>
                  {!isValidPhoneNumber(contactCellNumber, contactCountryDialCode) && contactCellNumber.trim() !== '' && (
                    <p className="mt-2 text-sm text-rose-600">{PHONE_NUMBER_REQUIRED_MESSAGE(getPhoneDigitsForCountry(contactCountryDialCode))}</p>
                  )}
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="contactEmail" className="block text-sm font-medium text-slate-700">
                      Enter Email <span className="text-[#C2410C]">*</span>
                    </label>
                  </div>
                  <input
                    id="contactEmail"
                    type="email"
                    value={contactEmailAddress}
                    onChange={(event) => setContactEmailAddress(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter Email"
                    onBlur={() => { if (contactEmailAddress.trim() === '' || !isValidEmail(contactEmailAddress)) { setFieldErrors({...fieldErrors, contactEmail: 'Valid email required'}); } else { setFieldErrors({...fieldErrors, contactEmail: undefined}); } }}
                  />
                  {!isValidEmail(contactEmailAddress) && contactEmailAddress.trim() !== '' && (
                    <p className="mt-2 text-sm text-rose-600">{INVALID_EMAIL_MESSAGE}</p>
                  )}
                  {fieldErrors['contactEmail'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['contactEmail']}</p>
                  )}
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <p className="block text-sm font-medium text-slate-700">How would you like us to communicate with you? <span className="text-[#C2410C]">*</span></p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { value: 'sms', label: 'Mobile/SMS', description: 'Receive updates and OTPs via SMS.' },
                      { value: 'email', label: 'Email', description: 'Receive updates and verification messages via email.' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setContactPreference(option.value as 'sms' | 'email');
                          setFieldErrors((prev) => {
                            const next = { ...prev };
                            delete next.contactPreference;
                            return next;
                          });
                        }}
                        className={`rounded-[13px] border p-6 text-left transition ${contactPreference === option.value ? 'border-[#6D28D9] bg-[#EEF2FF]' : 'border-[#E5E7EB] bg-white hover:border-[#A78BFA]'}`}
                      >
                        <p className="text-lg font-semibold text-slate-950">{option.label}</p>
                        <p className="mt-2 text-sm text-slate-500">{option.description}</p>
                      </button>
                    ))}
                  </div>
                  {fieldErrors['contactPreference'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['contactPreference']}</p>
                  )}
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowContactDetailsPage(false);
                      setShowBiometricsPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!contactPreference) {
                        setFieldErrors((prev) => ({ ...prev, contactPreference: 'Please select a contact preference' }));
                      }
                      if (!canContinue) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          contactCell: !isValidPhoneNumber(contactCellNumber, contactCountryDialCode) || contactCellNumber.trim() === '' ? 'Valid cell number required' : undefined,
                          contactEmail: !isValidEmail(contactEmailAddress) || contactEmailAddress.trim() === '' ? 'Valid email required' : undefined,
                          contactPreference: !contactPreference ? 'Please select a contact preference' : undefined,
                        }));
                        return;
                      }
                      setShowContactDetailsPage(false);
                      setShowOTPPage(true);
                    }}
                    aria-disabled={!canContinue}
                    tabIndex={canContinue ? 0 : -1}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                { !canContinue && renderMissingFields([
                  !isValidPhoneNumber(contactCellNumber, contactCountryDialCode) || contactCellNumber.trim() === '' ? 'Cell number' : '',
                  !isValidEmail(contactEmailAddress) || contactEmailAddress.trim() === '' ? 'Email' : '',
                  !contactPreference ? 'Contact preference' : '',
                ].filter(Boolean)) }

                <div className="mt-6 text-center text-xs text-slate-400">
                  Need More Time? <button type="button" className="font-semibold text-[#6D28D9]">Save For Later</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Stay Connected</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Fast notifications</p>
                    <p className="mt-1 text-sm text-slate-200">Get important updates about your application instantly.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Secure delivery</p>
                    <p className="mt-1 text-sm text-slate-200">Choose the channel that works best for you.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Verified contact</p>
                    <p className="mt-1 text-sm text-slate-200">We verify your information for a safer onboarding experience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showOTPPage) {
    const hasOtp = otpDigits.every((digit) => digit.trim() !== '');
    const maskedNumber = contactCellNumber ? contactCellNumber.slice(-4).padStart(contactCellNumber.length, '*') : '*****4321';
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="mb-8 text-center">
                <img src={logoSvg} alt="eNL Mutual Bank" className="mx-auto h-10" />
              </div>
              {renderProgressTracker()}

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Enter OTP</h1>
                  {renderTooltip('Enter the 4-digit code sent to your phone or email')}
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-500">We've sent a 4-digit code to {maskedNumber}</p>
              </div>

              <div className="mt-10 grid w-full max-w-[20rem] grid-cols-4 gap-4 mx-auto">
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => { otpInputRefs.current[index] = el; }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    autoComplete="one-time-code"
                    value={digit}
                    onChange={(event) => {
                      const rawValue = event.target.value.replace(/[^0-9]/g, '');
                      const value = rawValue.slice(0, 1);
                      setOtpDigits((prev) => {
                        const next = [...prev];
                        next[index] = value;
                        return next;
                      });
                      if (value && index < otpDigits.length - 1) {
                        otpInputRefs.current[index + 1]?.focus();
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Backspace' && !otpDigits[index] && index > 0) {
                        otpInputRefs.current[index - 1]?.focus();
                      }
                    }}
                    onPaste={(event) => {
                      event.preventDefault();
                      const paste = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, otpDigits.length - index);
                      if (!paste) return;
                      setOtpDigits((prev) => {
                        const next = [...prev];
                        for (let i = 0; i < paste.length; i += 1) {
                          if (index + i < next.length) {
                            next[index + i] = paste[i];
                          }
                        }
                        return next;
                      });
                      const nextIndex = Math.min(index + paste.length, otpDigits.length - 1);
                      otpInputRefs.current[nextIndex]?.focus();
                    }}
                    className="h-20 w-full max-w-[4rem] rounded-full border border-slate-300 bg-slate-50 px-4 text-center text-3xl font-semibold text-slate-900 shadow-sm outline-none transition focus:border-[#6D28D9] focus:bg-white focus:ring-2 focus:ring-[#E9D5FF]"
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!hasOtp) {
                    setFieldAlertMessage('Please enter the 4-digit code sent to your phone or email');
                    setShowFieldAlert(true);
                    return;
                  }
                  setShowOTPPage(false);
                  setShowLoginDetailsPage(true);
                }}
                aria-disabled={!hasOtp}
                tabIndex={hasOtp ? 0 : -1}
                className={`mt-10 w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${hasOtp ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
              >
                Verify
              </button>
              {renderSaveForLater()}
              {renderMissingFieldAlert()}

              <div className="mt-6 text-center text-sm text-slate-500">
                Didn't receive code? <button type="button" className="font-semibold text-[#6D28D9]">Resend OTP</button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Secure Verification</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">OTP delivery</p>
                    <p className="mt-1 text-sm text-slate-200">Your code is sent securely to your selected contact method.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Fast onboarding</p>
                    <p className="mt-1 text-sm text-slate-200">Verify quickly so you can proceed with your account setup.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Protected access</p>
                    <p className="mt-1 text-sm text-slate-200">Your OTP verification helps keep your account secure.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showLoginDetailsPage) {
    const isPersonalFlow = onboardingFlowType === 'personal';
    const passwordsMatch = loginPassword === loginConfirmPassword;
    const hasLoginDetails =
      loginUsername.trim() !== '' &&
      loginPassword.length >= 8 &&
      passwordsMatch;
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Create Login Details</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Set up secure login details for your banking profile.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="loginUsername" className="block text-sm font-medium text-slate-700">
                      Username or Email <span className="text-[#C2410C]">*</span>
                    </label>
                    {renderTooltip('Choose a unique username or use your email address')}
                  </div>
                  <input
                    id="loginUsername"
                    type="text"
                    value={loginUsername}
                    onChange={(event) => setLoginUsername(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Username or Email"
                    onBlur={() => { if (loginUsername.trim() === '') { setFieldErrors({...fieldErrors, loginUsername: REQUIRED_FIELD_MESSAGE}); } else { setFieldErrors({...fieldErrors, loginUsername: undefined}); } }}
                  />
                  {fieldErrors['loginUsername'] && renderWarningText(fieldErrors['loginUsername'])}
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="loginPassword" className="block text-sm font-medium text-slate-700">
                      Password <span className="text-[#C2410C]">*</span>
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      id="loginPassword"
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(event) => setLoginPassword(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 pr-12 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Password"
                      onBlur={() => { if (loginPassword.length < 8) { setFieldErrors({...fieldErrors, loginPassword: 'Password must be at least 8 characters'}); } else { setFieldErrors({...fieldErrors, loginPassword: undefined}); } }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((visible) => !visible)}
                      className="absolute inset-y-0 right-3 flex items-center text-slate-500 transition hover:text-slate-700"
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    >
                      {showLoginPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {fieldErrors['loginPassword'] && renderWarningText(fieldErrors['loginPassword'])}
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="loginConfirmPassword" className="block text-sm font-medium text-slate-700">
                      Confirm Password <span className="text-[#C2410C]">*</span>
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      id="loginConfirmPassword"
                      type={showLoginConfirmPassword ? 'text' : 'password'}
                      value={loginConfirmPassword}
                      onChange={(event) => setLoginConfirmPassword(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 pr-12 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Confirm Password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginConfirmPassword((visible) => !visible)}
                      className="absolute inset-y-0 right-3 flex items-center text-slate-500 transition hover:text-slate-700"
                      aria-label={showLoginConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showLoginConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {loginConfirmPassword.length > 0 && !passwordsMatch && (
                    <p className="mt-2 text-sm text-rose-600">Passwords don't match. Please make sure both fields are identical.</p>
                  )}
                </div>

                <div className="space-y-3 rounded-[13px] border border-[#E5E7EB] bg-[#F8F5FF] p-6 text-sm text-slate-700">
                  <p className="font-semibold text-slate-950">Password requirements</p>
                  <ul className="space-y-2 pl-4 text-sm">
                    {[
                      { label: 'At least 8 characters', valid: loginPassword.length >= 8 },
                      { label: 'At least 1 uppercase letter', valid: /[A-Z]/.test(loginPassword) },
                      { label: 'At least 1 lowercase letter', valid: /[a-z]/.test(loginPassword) },
                      { label: 'At least 1 number', valid: /[0-9]/.test(loginPassword) },
                      { label: 'Passwords match', valid: loginPassword === loginConfirmPassword && loginPassword.length > 0 },
                    ].map((rule) => (
                      <li key={rule.label} className={`flex items-center gap-2 ${rule.valid ? 'text-emerald-600' : 'text-slate-500'}`}>
                        <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${rule.valid ? 'border-emerald-600 bg-emerald-50' : 'border-slate-300 bg-white'}`} aria-hidden="true">
                          {rule.valid ? '✓' : '✕'}
                        </span>
                        {rule.label}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowLoginDetailsPage(false);
                      setShowOTPPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!hasLoginDetails) {
                        const missing = [];
                        if (loginUsername.trim() === '') missing.push('Username or Email');
                        if (loginPassword.length < 8) missing.push('Password (at least 8 characters)');
                        if (loginConfirmPassword.trim() === '' || loginConfirmPassword !== loginPassword) missing.push('Confirm Password');
                        setFieldAlertMessage(`Missing: ${missing.join(', ')}`);
                        setShowFieldAlert(true);
                        return;
                      }
                      setShowLoginDetailsPage(false);
                      if (isPersonalFlow) {
                        setShowPersonalDetailsPage(true);
                      } else {
                        setShowDirectorsDetailsPage(true);
                        setDirectorsPageSource('login');
                      }
                    }}
                    aria-disabled={!hasLoginDetails}
                    tabIndex={hasLoginDetails ? 0 : -1}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${hasLoginDetails ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
                {renderMissingFieldAlert()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </div>
    );
  }

  if (showPersonalDetailsPage) {
    const isBecha = personalAccountType === 'becha';
    const isBechaWithID = isBecha && selectedPersonalIdentificationType === 'id';
    const isBechaWithPassport = isBecha && selectedPersonalIdentificationType === 'passport';
    const canContinue = personalFullName.trim() !== '' && personalDateOfBirth.trim() !== '' && personalTitle !== '' && personalGender !== '';
    const titleOptions = ['Mr', 'Mrs', 'Miss', 'Ms', 'Dr', 'Prof'];
    const genderOptions = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];
    return (
      <PageTransition className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Tell Us About You</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Enter your personal details so we can complete your {isBecha ? 'Becha' : 'Nala'} account application.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="personalTitle" className="mb-3 block text-sm font-medium text-slate-700">Title <span className="text-[#C2410C]">*</span></label>
                    <select
                      id="personalTitle"
                      value={personalTitle}
                      onChange={(event) => setPersonalTitle(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    >
                      <option value="">Select title</option>
                      {titleOptions.map((title) => (
                        <option key={title} value={title}>{title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="personalGender" className="mb-3 block text-sm font-medium text-slate-700">Gender <span className="text-[#C2410C]">*</span></label>
                    <select
                      id="personalGender"
                      value={personalGender}
                      onChange={(event) => setPersonalGender(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    >
                      <option value="">Select gender</option>
                      {genderOptions.map((gender) => (
                        <option key={gender} value={gender}>{gender}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="personalFullName" className="mb-3 block text-sm font-medium text-slate-700">Full Name <span className="text-[#C2410C]">*</span></label>
                  <input
                    id="personalFullName"
                    type="text"
                    value={personalFullName}
                    onChange={(event) => setPersonalFullName(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder={selectedPersonalIdentificationType === 'passport' ? 'Enter your full name as per your passport' : 'Enter your full name as per your South African ID'}
                  />
                </div>

                {/* Country where tax is paid field removed as requested */}

                <div>
                  <label htmlFor="personalDateOfBirth" className="mb-3 block text-sm font-medium text-slate-700">Date of Birth <span className="text-[#C2410C]">*</span></label>
                  <input
                    id="personalDateOfBirth"
                    type="date"
                    value={personalDateOfBirth}
                    onChange={(event) => { setPersonalDateOfBirth(event.target.value); setPersonalPrefilledFromID(false); }}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  />
                  {personalPrefilledFromID && (
                    <p className="mt-2 text-xs text-slate-500">Prefilled from South African ID</p>
                  )}
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => { setShowPersonalDetailsPage(false); setShowLoginDetailsPage(true); }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!canContinue) {
                        const missing = [];
                        if (!personalTitle) missing.push('Title');
                        if (!personalGender) missing.push('Gender');
                        if (!personalFullName.trim()) missing.push('Full name');
                        
                        if (!personalDateOfBirth.trim()) missing.push('Date of birth');
                        setFieldAlertMessage(`Missing: ${missing.join(', ')}`);
                        setShowFieldAlert(true);
                        return;
                      }
                      setShowPersonalDetailsPage(false);
                      setShowPersonalAddressPage(true);
                    }}
                    aria-disabled={!canContinue}
                    tabIndex={canContinue ? 0 : -1}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                { !canContinue && renderMissingFields([!personalTitle ? 'Title' : '', !personalGender ? 'Gender' : '', !(personalFullName.trim()) ? 'Full name' : '', !(personalDateOfBirth.trim()) ? 'Date of birth' : ''].filter(Boolean)) }
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </PageTransition>
    );
  }

  if (showPersonalIncomePage) {
    const hasIncomeData = personalIncomeBracket !== '' && personalSourceOfIncome !== '';
    const bracketOptions = personalAccountType === 'nala'
      ? [
          'R10 000 - R20 000',
          'R20 000 - R40 000',
          'R40 000 - R60 000',
          'R60 000 - R80 000',
          'R80 000 and above',
        ]
      : [
          'R0 - R2 000',
          'R2 000 - R4 000',
          'R4 000 - R6 000',
          'R6 000 - R8 000',
          'R8 000 and above',
        ];
    const sourceOptions = [
      { value: 'salary', label: 'Salary' },
      { value: 'business', label: 'Business income' },
      { value: 'freelance', label: 'Freelance / contract' },
      { value: 'investment', label: 'Investment income' },
      { value: 'other', label: 'Other' },
    ];
    return (
      <PageTransition className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Income and Source</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  Tell us about your income so we can offer the right {personalAccountType === 'nala' ? 'Nala' : 'Becha'} account experience.
                </p>
              </div>

              <div className="mt-10 space-y-8">
                <div>
                  <label htmlFor="personalIncomeBracket" className="mb-3 block text-sm font-medium text-slate-700">Select Income Bracket <span className="text-[#C2410C]">*</span></label>
                  <select
                    id="personalIncomeBracket"
                    value={personalIncomeBracket}
                    onChange={(event) => setPersonalIncomeBracket(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    <option value="">Select bracket</option>
                    {bracketOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="personalSourceOfIncome" className="mb-3 block text-sm font-medium text-slate-700">Select Source of Income <span className="text-[#C2410C]">*</span></label>
                  <select
                    id="personalSourceOfIncome"
                    value={personalSourceOfIncome}
                    onChange={(event) => setPersonalSourceOfIncome(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    <option value="">Select source</option>
                    {sourceOptions.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => { setShowPersonalIncomePage(false); setShowPersonalAddressPage(true); }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPersonalIncomePage(false);
                      clearAllPageFlags();
                      setShowTermsPage(true);
                    }}
                    disabled={!hasIncomeData}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${hasIncomeData ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                { !hasIncomeData && renderMissingFields([!personalIncomeBracket ? 'Income bracket' : '', !personalSourceOfIncome ? 'Source of income' : ''].filter(Boolean)) }
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </PageTransition>
    );
  }

  if (showPersonalAddressPage) {
    const hasAddressData = personalStreetNumber.trim() !== '' && personalStreetName.trim() !== '' && personalSuburb.trim() !== '' && personalCity.trim() !== '' && personalProvince.trim() !== '' && personalPostalCode.trim() !== '' && personalCountry.trim() !== '';
    return (
      <PageTransition className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Enter Address</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Provide your address so we can finalize your Becha account setup.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="personalStreetNumber" className="mb-3 block text-sm font-medium text-slate-700">Street Number <span className="text-[#C2410C]">*</span></label>
                    <input
                      id="personalStreetNumber"
                      type="text"
                      value={personalStreetNumber}
                      onChange={(event) => setPersonalStreetNumber(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter street number"
                    />
                  </div>
                  <div>
                    <label htmlFor="personalStreetName" className="mb-3 block text-sm font-medium text-slate-700">Street Name <span className="text-[#C2410C]">*</span></label>
                    <input
                      id="personalStreetName"
                      type="text"
                      value={personalStreetName}
                      onChange={(event) => setPersonalStreetName(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter street name"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="personalSuburb" className="mb-3 block text-sm font-medium text-slate-700">Suburb <span className="text-[#C2410C]">*</span></label>
                    <input
                      id="personalSuburb"
                      type="text"
                      value={personalSuburb}
                      onChange={(event) => setPersonalSuburb(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter suburb"
                    />
                  </div>
                  <div>
                    <label htmlFor="personalCity" className="mb-3 block text-sm font-medium text-slate-700">City <span className="text-[#C2410C]">*</span></label>
                    <input
                      id="personalCity"
                      type="text"
                      value={personalCity}
                      onChange={(event) => setPersonalCity(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter city"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="personalPostalCode" className="mb-3 block text-sm font-medium text-slate-700">Postal Code <span className="text-[#C2410C]">*</span></label>
                    <input
                      id="personalPostalCode"
                      type="text"
                      value={personalPostalCode}
                      onChange={(event) => setPersonalPostalCode(cleanNumericInput(event.target.value))}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter postal code"
                    />
                  </div>
                  <div>
                    <label htmlFor="personalProvince" className="mb-3 block text-sm font-medium text-slate-700">Province <span className="text-[#C2410C]">*</span></label>
                    <select
                      id="personalProvince"
                      value={personalProvince}
                      onChange={(event) => setPersonalProvince(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    >
                      <option value="">Select province</option>
                      <option value="Eastern Cape">Eastern Cape</option>
                      <option value="Free State">Free State</option>
                      <option value="Gauteng">Gauteng</option>
                      <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                      <option value="Limpopo">Limpopo</option>
                      <option value="Mpumalanga">Mpumalanga</option>
                      <option value="Northern Cape">Northern Cape</option>
                      <option value="North West">North West</option>
                      <option value="Western Cape">Western Cape</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="personalCountry" className="mb-3 block text-sm font-medium text-slate-700">Country <span className="text-[#C2410C]">*</span></label>
                  <select
                    id="personalCountry"
                    value={personalCountry}
                    onChange={(event) => setPersonalCountry(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    {countries.map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => { setShowPersonalAddressPage(false); setShowPersonalDetailsPage(true); }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPersonalAddressPage(false);
                      if (personalAccountType === 'nala') {
                        setShowPersonalProofOfAddressPage(true);
                      } else {
                        setShowPersonalIncomePage(true);
                      }
                    }}
                    disabled={!hasAddressData}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${hasAddressData ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                { !hasAddressData && renderMissingFields([!personalStreetNumber ? 'Street number' : '', !personalStreetName ? 'Street name' : '', !personalSuburb ? 'Suburb' : '', !personalCity ? 'City' : '', !personalProvince ? 'Province' : '', !personalPostalCode ? 'Postal code' : '', !personalCountry ? 'Country' : ''].filter(Boolean)) }
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </PageTransition>
    );
  }

  if (showPersonalProofOfAddressPage) {
    const canContinue = personalProofAddressFiles.length > 0;
    return (
      <PageTransition className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Proof of Address</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Upload a recent proof of address document so we can verify your Nala account.</p>
              </div>

              <div className="mt-10 space-y-8">
                <label htmlFor="personalProofAddress" className="file-drop">
                  <span className="mb-3 block text-sm font-medium text-slate-700">Proof of Address <span className="text-[#C2410C]">*</span></span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                  </svg>
                  <div className="file-drop-description">
                    <p className="title">Drag & Drop or choose files to upload</p>
                    <p className="hint">Select zip, JPEG, PNG or PDF</p>
                  </div>
                  <input
                    id="personalProofAddress"
                    type="file"
                    multiple
                    accept=".zip,image/jpeg,image/png,application/pdf"
                    className="sr-only"
                    onChange={(event) => {
                      const files = Array.from(event.target.files ?? []);
                      setPersonalProofAddressFiles(files);
                      setPersonalProofAddressFileNames(files.map((file) => file.name));
                    }}
                  />
                </label>

                <FileUploadDisplay files={personalProofAddressFiles} onRemove={removePersonalProofAddressFile} />

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => { setShowPersonalProofOfAddressPage(false); setShowPersonalAddressPage(true); }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPersonalProofOfAddressPage(false);
                      setShowPersonalIncomePage(true);
                    }}
                    disabled={!canContinue}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                { !canContinue && renderMissingFields(['Proof of address document'].filter(Boolean)) }
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <RightPanelGlassBox title="Banking You for a Purpose" />
          </div>
        </div>
      </PageTransition>
    );
  }

  if (showDirectorsDetailsPage) {
    const hasDirectorDetails =
      directorFirstName.trim() !== '' &&
      directorSurname.trim() !== '' &&
      directorIDNumber.trim() !== '' &&
      directorDOB.trim() !== '' &&
      directorTitle.trim() !== '' &&
      directorGender.trim() !== '' &&
      directorAddressType.trim() !== '' &&
      directorStreetHousePlotNumber.trim() !== '' &&
      directorStreetName.trim() !== '' &&
      directorCity.trim() !== '' &&
      directorProvince.trim() !== '' &&
      (selectedIdentificationType === 'passport'
        ? directorTaxCountry.trim() !== ''
        : true);

    const memberLabel = isMemberBasedBusiness ? 'Member' : 'Director';
    const memberLabelPlural = isMemberBasedBusiness ? 'Members' : 'Directors';
    const memberLabelLower = isMemberBasedBusiness ? 'member' : 'director';

    const detailsPageTitle = isMemberBasedBusiness
      ? 'Members Details'
      : selectedSoleAccount === 'pusha'
        ? 'Stakeholder Details'
        : 'Directors Details';
    const detailsPageDescription = isMemberBasedBusiness
      ? `Please provide details for the ${selectedBusinessType === 'close-corporation' ? 'close corporation' : 'cooperative'} member.`
      : selectedSoleAccount === 'pusha'
        ? 'Please provide details for the account stakeholder.'
        : 'Please provide details for the account director.';
    const detailsReviewTitle = isMemberBasedBusiness
      ? 'Members Review'
      : selectedSoleAccount === 'pusha'
        ? 'Stakeholder Review'
        : 'Directors Review';
    const detailsReviewDescription = isMemberBasedBusiness
      ? 'Entering member details helps verify your business account.'
      : selectedSoleAccount === 'pusha'
        ? 'Entering stakeholder details helps verify your business account.'
        : 'Entering directors details helps verify your business account.';

    const stepTitles = {
      personal: {
        label: 'Step 4.1 — Personal Details',
        description: isMemberBasedBusiness
          ? 'Provide the member’s title, name, and gender.'
          : 'Provide the director’s title, name, and gender.',
      },
      address: {
        label: 'Step 4.2 — Address',
        description: isMemberBasedBusiness
          ? 'Enter the member’s address details for verification.'
          : 'Enter the director’s address details for verification.',
      },
      identity: {
        label: 'Step 4.3 — Identity',
        description: isMemberBasedBusiness
          ? 'Add the member’s ID or passport details and tax information.'
          : 'Add the director’s ID or passport details and tax information.',
      },
    };

    const isPersonalStepValid =
      directorTitle.trim() !== '' &&
      directorFirstName.trim() !== '' &&
      directorSurname.trim() !== '' &&
      directorGender.trim() !== '';

    const isAddressStepValid =
      directorAddressType.trim() !== '' &&
      directorStreetHousePlotNumber.trim() !== '' &&
      directorStreetName.trim() !== '' &&
      directorCity.trim() !== '' &&
      directorProvince.trim() !== '';

    const isIdentityStepValid =
      directorIDNumber.trim() !== '' &&
      directorDOB.trim() !== '' &&
      (selectedIdentificationType === 'passport'
        ? directorTaxCountry.trim() !== ''
        : true);

    const canProceedToNextStep =
      directorDetailsStep === 'personal'
        ? isPersonalStepValid
        : directorDetailsStep === 'address'
          ? isAddressStepValid
          : isIdentityStepValid;

    const directorDetailsStepContent = (() => {
      switch (directorDetailsStep) {
        case 'personal':
          return (
            <div className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="directorTitle" className="mb-3 block text-sm font-medium text-slate-700">
                    Title <span className="text-[#C2410C]">*</span>
                  </label>
                  <select
                    id="directorTitle"
                    value={directorTitle}
                    onChange={(event) => setDirectorTitle(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    <option value="">Select title</option>
                    <option value="Mr">Mr</option>
                    <option value="Ms">Ms</option>
                    <option value="Mrs">Mrs</option>
                    <option value="Dr">Dr</option>
                    <option value="Prof">Prof</option>
                    <option value="Other">Other</option>
                  </select>
                  {fieldErrors['directorTitle'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorTitle']}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="directorGender" className="mb-3 block text-sm font-medium text-slate-700">
                    Gender <span className="text-[#C2410C]">*</span>
                  </label>
                  <select
                    id="directorGender"
                    value={directorGender}
                    onChange={(event) => setDirectorGender(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                  {fieldErrors['directorGender'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorGender']}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="directorFirstName" className="mb-3 block text-sm font-medium text-slate-700">
                    First Name <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="directorFirstName"
                    type="text"
                    value={directorFirstName}
                    onChange={(event) => setDirectorFirstName(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter first name"
                  />
                  {fieldErrors['directorFirstName'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorFirstName']}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="directorSurname" className="mb-3 block text-sm font-medium text-slate-700">
                    Surname <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="directorSurname"
                    type="text"
                    value={directorSurname}
                    onChange={(event) => setDirectorSurname(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter surname"
                  />
                  {fieldErrors['directorSurname'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorSurname']}</p>
                  )}
                </div>
              </div>
            </div>
          );

        case 'address':
          return (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="directorAddressType" className="mb-3 block text-sm font-medium text-slate-700">
                    Address type <span className="text-[#C2410C]">*</span>
                  </label>
                  <select
                    id="directorAddressType"
                    value={directorAddressType}
                    onChange={(event) => setDirectorAddressType(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    <option value="">Select address type</option>
                    <option value="House">House</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Plot/Farm">Plot/Farm</option>
                  </select>
                  {fieldErrors['directorAddressType'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorAddressType']}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="directorStreetHousePlotNumber" className="mb-3 block text-sm font-medium text-slate-700">
                    Street/House/Plot number <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="directorStreetHousePlotNumber"
                    type="text"
                    value={directorStreetHousePlotNumber}
                    onChange={(event) => setDirectorStreetHousePlotNumber(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter street/house/plot number"
                  />
                  {fieldErrors['directorStreetHousePlotNumber'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorStreetHousePlotNumber']}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="directorStreetName" className="mb-3 block text-sm font-medium text-slate-700">
                    Street Name <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="directorStreetName"
                    type="text"
                    value={directorStreetName}
                    onChange={(event) => setDirectorStreetName(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter street name"
                  />
                  {fieldErrors['directorStreetName'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorStreetName']}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="directorCity" className="mb-3 block text-sm font-medium text-slate-700">
                    City <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="directorCity"
                    type="text"
                    value={directorCity}
                    onChange={(event) => setDirectorCity(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter city"
                  />
                  {fieldErrors['directorCity'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorCity']}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="directorProvince" className="mb-3 block text-sm font-medium text-slate-700">
                  Province <span className="text-[#C2410C]">*</span>
                </label>
                <select
                  id="directorProvince"
                  value={directorProvince}
                  onChange={(event) => setDirectorProvince(event.target.value)}
                  required
                  className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                >
                  <option value="">Select province</option>
                  <option value="Eastern Cape">Eastern Cape</option>
                  <option value="Free State">Free State</option>
                  <option value="Gauteng">Gauteng</option>
                  <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                  <option value="Limpopo">Limpopo</option>
                  <option value="Mpumalanga">Mpumalanga</option>
                  <option value="Northern Cape">Northern Cape</option>
                  <option value="North West">North West</option>
                  <option value="Western Cape">Western Cape</option>
                </select>
                {fieldErrors['directorProvince'] && (
                  <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorProvince']}</p>
                )}
              </div>
            </div>
          );

        default:
          return (
            <div className="space-y-8">
              <div>
                <label htmlFor="directorIDNumber" className="mb-3 block text-sm font-medium text-slate-700">
                  {selectedIdentificationType === 'passport' ? 'Passport Number' : 'I.D Number'} <span className="text-[#C2410C]">*</span>
                </label>
                <input
                  id="directorIDNumber"
                  type="text"
                  value={directorIDNumber}
                  onChange={(event) => {
                    const newID = event.target.value;
                    setDirectorIDNumber(newID);
                    setDirectorPrefilledFromID(false);
                    if (selectedIdentificationType === 'id') {
                      const parsedDOB = parseDOBFromSAID(newID);
                      if (parsedDOB) {
                        setDirectorDOB(parsedDOB);
                      }
                    }
                  }}
                  required
                  className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  placeholder={selectedIdentificationType === 'passport' ? 'Passport Number' : 'I.D Number'}
                />
                {fieldErrors['directorIDNumber'] && (
                  <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorIDNumber']}</p>
                )}
                {directorPrefilledFromID && selectedIdentificationType === 'id' && (
                  <p className="mt-2 text-xs text-slate-500">Prefilled from South African ID</p>
                )}
              </div>

              <div>
                <label htmlFor="directorDOB" className="mb-3 block text-sm font-medium text-slate-700">
                  Date Of Birth <span className="text-[#C2410C]">*</span>
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="directorDOB"
                    type="date"
                    value={directorDOB}
                    onChange={(event) => { setDirectorDOB(event.target.value); setDirectorPrefilledFromID(false); }}
                    readOnly={directorPrefilledFromID && selectedIdentificationType === 'id'}
                    required
                    className="flex-1 rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  />
                  <button
                    type="button"
                    onClick={() => setDirectorDOB('')}
                    className="rounded-[10px] px-3 py-2 text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    Clear
                  </button>
                </div>
                {directorPrefilledFromID && selectedIdentificationType === 'id' && (
                  <p className="mt-2 text-xs text-slate-500">Prefilled from South African ID</p>
                )}
                {fieldErrors['directorDOB'] && (
                  <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorDOB']}</p>
                )}
              </div>

              {selectedIdentificationType === 'passport' && (
                <div>
                  <label htmlFor="directorTaxCountry" className="mb-3 block text-sm font-medium text-slate-700">
                    Country where tax is paid <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="directorTaxCountry"
                    type="text"
                    list="director-country-options"
                    value={directorTaxCountry}
                    onChange={(event) => setDirectorTaxCountry(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Search and select your country"
                  />
                  <datalist id="director-country-options">
                    {countries.map((country) => (
                      <option key={country} value={country} />
                    ))}
                  </datalist>
                  {fieldErrors['directorTaxCountry'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorTaxCountry']}</p>
                  )}
                </div>
              )}

              <div className="rounded-[13px] border border-[#E8E5FF] bg-[#F8F5FF] p-4">
                <p className="text-sm text-slate-700">Save these {memberLabelLower} details so they can be reused in other pages.</p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      const details = {
                        firstName: directorFirstName,
                        surname: directorSurname,
                        fullName: [directorFirstName, directorSurname].filter(Boolean).join(' '),
                        idNumber: directorIDNumber,
                        dob: directorDOB,
                        title: directorTitle,
                        gender: directorGender,
                        taxCountry: directorTaxCountry,
                        addressType: directorAddressType,
                        streetHousePlotNumber: directorStreetHousePlotNumber,
                        streetName: directorStreetName,
                        city: directorCity,
                        province: directorProvince,
                        selectedIdentificationType,
                      };
                      localStorage.setItem('enlSavedDirectorDetails', JSON.stringify(details));
                      setSavedDirectorDetails(details);
                      setDirectorDetailsSaveMessage(`${memberLabel} details saved for reuse.`);
                      window.setTimeout(() => setDirectorDetailsSaveMessage(''), 4000);
                    }}
                    disabled={!directorFirstName.trim() || !directorSurname.trim() || !directorIDNumber.trim() || !directorAddressType.trim() || !directorStreetHousePlotNumber.trim() || !directorStreetName.trim() || !directorCity.trim() || !directorProvince.trim()}
                    className={`w-full rounded-[13px] border px-6 py-3 text-sm font-semibold transition ${directorFirstName.trim() && directorSurname.trim() && directorIDNumber.trim() ? 'border-[#662E91] bg-white text-[#662E91] hover:bg-[#F6EEFF]' : 'border-slate-300 bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                  >
                    Save my details
                  </button>
                  {savedDirectorDetails && (
                    <div className="rounded-[13px] bg-white p-4 text-sm text-slate-700">
                      <p className="font-semibold text-slate-900">Saved details:</p>
                      <p>{savedDirectorDetails.fullName}</p>
                      <p className="text-xs text-slate-500">Available for reuse in other pages.</p>
                    </div>
                  )}
                </div>
                {directorDetailsSaveMessage && (
                  <p className="mt-3 text-sm text-emerald-600">{directorDetailsSaveMessage}</p>
                )}
              </div>
            </div>
          );
      }
    })();

    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">{detailsPageTitle}</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">{detailsPageDescription}</p>
              </div>

              <div className="mt-10" onBlur={handleFormBlurCapture}>
                <div className="rounded-[13px] border border-[#EAE5FF] bg-[#F6F0FF] p-6">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#662E91]">{stepTitles[directorDetailsStep].label}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{stepTitles[directorDetailsStep].description}</p>
                </div>

                <div className="mt-8 space-y-8">
                  {directorDetailsStepContent}
                </div>

                <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      if (directorDetailsStep === 'personal') {
                        setShowDirectorsDetailsPage(false);
                        if (directorsPageSource === 'id') {
                          setShowSouthAfricanIDPage(true);
                        } else {
                          setShowLoginDetailsPage(true);
                        }
                      } else if (directorDetailsStep === 'address') {
                        setDirectorDetailsStep('personal');
                      } else {
                        setDirectorDetailsStep('address');
                      }
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    {directorDetailsStep === 'personal' ? 'Previous' : 'Back'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (directorDetailsStep === 'personal') {
                        setDirectorDetailsStep('address');
                      } else if (directorDetailsStep === 'address') {
                        setDirectorDetailsStep('identity');
                      } else {
                        setShowDirectorsDetailsPage(false);
                        setShowBusinessDetailsPage(true);
                      }
                    }}
                    disabled={!canProceedToNextStep}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canProceedToNextStep ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">{detailsReviewTitle}</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Accurate identity</p>
                    <p className="mt-1 text-sm text-slate-200">{detailsReviewDescription}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Regulatory compliance</p>
                    <p className="mt-1 text-sm text-slate-200">We collect the required details to complete your registration.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Secure profile</p>
                    <p className="mt-1 text-sm text-slate-200">Your information is used only for account setup and compliance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showBusinessDetailsPage) {
    const isPushaBusinessDetails = selectedSoleAccount === 'pusha';
    const isOwnerAccountDetails = selectedBusinessType === 'sole-proprietor' && selectedSoleAccount === 'owner';
    const businessNumberValid = isValidPhoneNumber(businessContactNumber, businessContactCountryDialCode);
    const businessEmailValid = isValidEmail(businessContactEmail);
    const addressFieldsComplete =
      businessStreetAddress.trim() !== '' &&
      businessSuburb.trim() !== '' &&
      businessCity.trim() !== '' &&
      businessProvince.trim() !== '';
    const corporateProfileComplete =
      businessEmployeeCount.trim() !== '' &&
      businessEstablishedDate.trim() !== '' &&
      businessNumberOfDirectors.trim() !== '' &&
      businessNumberOfAuthorisedSignatories.trim() !== '';
    const commonDetailsValid =
      businessName.trim() !== '' &&
      businessNumberValid &&
      businessEmailValid &&
      addressFieldsComplete &&
      corporateProfileComplete;
    const canContinue = isPushaBusinessDetails
      ? commonDetailsValid &&
        businessIndustry.trim() !== '' &&
        businessTurnover.trim() !== '' 
      : commonDetailsValid &&
        businessRegistrationNumber.trim() !== '' &&
        businessSourceOfIncome.trim() !== '';

    const businessStepTitles = {
      details: {
        label: 'Step 5.1 — Business Details',
        description: 'Provide registered business information and optional trading details.',
      },
      address: {
        label: 'Step 5.2 — Business Address',
        description: 'Provide your business location and company profile.',
      },
      compliance: {
        label: 'Step 5.3 — Contact & Compliance',
        description: 'Confirm business contact details and compliance information.',
      },
    } as const;

    const businessDetailsValid =
      businessName.trim() !== '' &&
      (!isPushaBusinessDetails ? businessRegistrationNumber.trim() !== '' : true);

    const businessDirectorFieldsValid =
      Number(businessNumberOfDirectors) > 0
        ? directorTitle.trim() !== '' &&
          directorGender.trim() !== '' &&
          directorFullName.trim() !== '' &&
          directorSurname.trim() !== '' &&
          directorIdentificationType.trim() !== '' &&
          directorIDNumber.trim() !== '' &&
          directorDOB.trim() !== '' &&
          directorAddressType.trim() !== '' &&
          directorStreetHousePlotNumber.trim() !== '' &&
          directorStreetName.trim() !== '' &&
          directorCity.trim() !== '' &&
          directorProvince.trim() !== '' &&
          directorPhone.trim() !== '' &&
          isValidEmail(directorEmail) &&
          directorOwnershipPercentage.trim() !== '' &&
          directorRole.trim() !== '' &&
          directorVotingRights.trim() !== '' &&
          directorIDDocumentFiles.length > 0 &&
          directorIdSelfieFiles.length > 0 &&
          directorProofAddressFiles.length > 0
        : true;

    const businessAddressValid =
      addressFieldsComplete &&
      corporateProfileComplete &&
      businessDirectorFieldsValid;

    const memberLabel = isMemberBasedBusiness ? 'Member' : 'Director';
    const memberLabelPlural = isMemberBasedBusiness ? 'Members' : 'Directors';
    const memberLabelLower = isMemberBasedBusiness ? 'member' : 'director';

    const businessComplianceValid =
      businessNumberValid &&
      businessEmailValid &&
      (isPushaBusinessDetails
        ? businessIndustry.trim() !== '' &&
          businessTurnover.trim() !== ''
        : businessSourceOfIncome.trim() !== '');

    const canProceedToNextStep =
      businessDetailsStep === 'details'
        ? businessDetailsValid
        : businessDetailsStep === 'address'
          ? businessAddressValid
          : businessComplianceValid;

    const businessMissingFields =
      businessDetailsStep === 'details'
        ? [
          businessName.trim() === '' && 'Business name',
          !isPushaBusinessDetails && businessRegistrationNumber.trim() === '' && 'Registration number',
        ].filter(Boolean)
        : businessDetailsStep === 'address'
          ? [
            businessStreetAddress.trim() === '' && 'Business address',
            businessSuburb.trim() === '' && 'Suburb',
            businessCity.trim() === '' && 'City',
            businessProvince.trim() === '' && 'Province',
            businessEmployeeCount.trim() === '' && 'Employee count',
            businessEstablishedDate.trim() === '' && 'Established date',
            businessNumberOfDirectors.trim() === '' && `Number of ${memberLabelPlural.toLowerCase()}`,
            businessNumberOfAuthorisedSignatories.trim() === '' && 'Number of authorised signatories',
            Number(businessNumberOfDirectors) > 0 && directorTitle.trim() === '' && `${memberLabel} title`,
            Number(businessNumberOfDirectors) > 0 && directorGender.trim() === '' && `${memberLabel} gender`,
            Number(businessNumberOfDirectors) > 0 && directorFullName.trim() === '' && `${memberLabel} full name`,
            Number(businessNumberOfDirectors) > 0 && directorSurname.trim() === '' && `${memberLabel} surname`,
            Number(businessNumberOfDirectors) > 0 && directorIDNumber.trim() === '' && `${memberLabel} ID number`,
            Number(businessNumberOfDirectors) > 0 && directorDOB.trim() === '' && `${memberLabel} date of birth`,
            Number(businessNumberOfDirectors) > 0 && directorAddressType.trim() === '' && `${memberLabel} residential address type`,
            Number(businessNumberOfDirectors) > 0 && directorStreetHousePlotNumber.trim() === '' && `${memberLabel} street/house/plot number`,
            Number(businessNumberOfDirectors) > 0 && directorStreetName.trim() === '' && `${memberLabel} street name`,
            Number(businessNumberOfDirectors) > 0 && directorCity.trim() === '' && `${memberLabel} city`,
            Number(businessNumberOfDirectors) > 0 && directorProvince.trim() === '' && `${memberLabel} province`,
            Number(businessNumberOfDirectors) > 0 && directorPhone.trim() === '' && `${memberLabel} phone number`,
            Number(businessNumberOfDirectors) > 0 && (!isValidEmail(directorEmail) || directorEmail.trim() === '') && `${memberLabel} email address`,
            Number(businessNumberOfDirectors) > 0 && directorOwnershipPercentage.trim() === '' && 'Ownership percentage',
            Number(businessNumberOfDirectors) > 0 && directorRole.trim() === '' && `${memberLabel} role`,
            Number(businessNumberOfDirectors) > 0 && directorVotingRights.trim() === '' && `${memberLabel} voting rights`,
            Number(businessNumberOfDirectors) > 0 && directorIDDocumentFiles.length === 0 && `${memberLabel} ID document`,
            Number(businessNumberOfDirectors) > 0 && directorIdSelfieFiles.length === 0 && `${memberLabel} selfie`,
            Number(businessNumberOfDirectors) > 0 && directorProofAddressFiles.length === 0 && `${memberLabel} proof of address`,
          ].filter(Boolean)
          : [
            !businessNumberValid && 'Business contact number',
            !businessEmailValid && 'Business email',
            isPushaBusinessDetails && businessIndustry.trim() === '' && 'Industry',
            isPushaBusinessDetails && businessTurnover.trim() === '' && 'Turnover',
            !isPushaBusinessDetails && businessSourceOfIncome.trim() === '' && 'Source of income',
          ].filter(Boolean);

    const businessDetailsStepContent = (() => {
      switch (businessDetailsStep) {
        case 'details':
          return (
            <div className="space-y-8">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <label htmlFor="businessName" className="block text-sm font-medium text-slate-700">
                    Business Name <span className="text-[#C2410C]">*</span>
                  </label>
                  {renderTooltip('Enter the official registered name of your business')}
                </div>
                <input
                  id="businessName"
                  type="text"
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                  required
                  className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  placeholder="Enter business name"
                  onBlur={() => {
                    if (businessName.trim() === '') {
                      setFieldErrors({ ...fieldErrors, businessName: REQUIRED_FIELD_MESSAGE });
                    } else {
                      setFieldErrors({ ...fieldErrors, businessName: undefined });
                    }
                  }}
                />
                {fieldErrors['businessName'] && (
                  <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessName']}</p>
                )}
              </div>

              <div>
                <label htmlFor="businessTradingName" className="mb-3 block text-sm font-medium text-slate-700">
                  Trading Name
                </label>
                <input
                  id="businessTradingName"
                  type="text"
                  value={businessTradingName}
                  onChange={(event) => setBusinessTradingName(event.target.value)}
                  className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  placeholder="Enter trading name (optional)"
                />
              </div>

              {!isPushaBusinessDetails && (
                <div>
                  <label htmlFor="businessRegistrationNumber" className="mb-3 block text-sm font-medium text-slate-700">
                    Registration Number <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessRegistrationNumber"
                    type="text"
                    value={businessRegistrationNumber}
                    onChange={(event) => setBusinessRegistrationNumber(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter registration number"
                  />
                  {fieldErrors['businessRegistrationNumber'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessRegistrationNumber']}</p>
                  )}
                </div>
              )}
            </div>
          );
        case 'address':
          return (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="businessStreetAddress" className="mb-3 block text-sm font-medium text-slate-700">
                    Business Address <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessStreetAddress"
                    type="text"
                    value={businessStreetAddress}
                    onChange={(event) => setBusinessStreetAddress(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter street address"
                    onBlur={() => {
                      if (businessStreetAddress.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessStreetAddress: REQUIRED_FIELD_MESSAGE });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessStreetAddress: undefined });
                      }
                    }}
                  />
                  {fieldErrors['businessStreetAddress'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessStreetAddress']}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="businessSuburb" className="mb-3 block text-sm font-medium text-slate-700">
                    Suburb <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessSuburb"
                    type="text"
                    value={businessSuburb}
                    onChange={(event) => setBusinessSuburb(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter suburb"
                    onBlur={() => {
                      if (businessSuburb.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessSuburb: REQUIRED_FIELD_MESSAGE });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessSuburb: undefined });
                      }
                    }}
                  />
                  {fieldErrors['businessSuburb'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessSuburb']}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="businessCity" className="mb-3 block text-sm font-medium text-slate-700">
                    City <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessCity"
                    type="text"
                    value={businessCity}
                    onChange={(event) => setBusinessCity(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter city"
                    onBlur={() => {
                      if (businessCity.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessCity: REQUIRED_FIELD_MESSAGE });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessCity: undefined });
                      }
                    }}
                  />
                  {fieldErrors['businessCity'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessCity']}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="businessProvince" className="mb-3 block text-sm font-medium text-slate-700">
                    Province <span className="text-[#C2410C]">*</span>
                  </label>
                  <select
                    id="businessProvince"
                    value={businessProvince}
                    onChange={(event) => setBusinessProvince(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    onBlur={() => {
                      if (businessProvince.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessProvince: REQUIRED_FIELD_MESSAGE });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessProvince: undefined });
                      }
                    }}
                  >
                    <option value="">Select province</option>
                    <option value="Eastern Cape">Eastern Cape</option>
                    <option value="Free State">Free State</option>
                    <option value="Gauteng">Gauteng</option>
                    <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                    <option value="Limpopo">Limpopo</option>
                    <option value="Mpumalanga">Mpumalanga</option>
                    <option value="Northern Cape">Northern Cape</option>
                    <option value="North West">North West</option>
                    <option value="Western Cape">Western Cape</option>
                  </select>
                  {fieldErrors['businessProvince'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessProvince']}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="businessEmployeeCount" className="mb-3 block text-sm font-medium text-slate-700">
                    Employee count <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessEmployeeCount"
                    type="number"
                    min="0"
                    value={businessEmployeeCount}
                    onChange={(event) => setBusinessEmployeeCount(cleanNumericInput(event.target.value))}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter number of employees"
                    onBlur={() => {
                      if (businessEmployeeCount.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessEmployeeCount: REQUIRED_FIELD_MESSAGE });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessEmployeeCount: undefined });
                      }
                    }}
                  />
                  {fieldErrors['businessEmployeeCount'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessEmployeeCount']}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="businessEstablishedDate" className="mb-3 block text-sm font-medium text-slate-700">
                    Established date <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessEstablishedDate"
                    type="date"
                    value={businessEstablishedDate}
                    onChange={(event) => setBusinessEstablishedDate(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    onBlur={() => {
                      if (businessEstablishedDate.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessEstablishedDate: REQUIRED_FIELD_MESSAGE });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessEstablishedDate: undefined });
                      }
                    }}
                  />
                  {fieldErrors['businessEstablishedDate'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessEstablishedDate']}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="businessNumberOfDirectors" className="mb-3 block text-sm font-medium text-slate-700">
                    Number of {memberLabelPlural.toLowerCase()} <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessNumberOfDirectors"
                    type="number"
                    min="0"
                    value={businessNumberOfDirectors}
                    onChange={(event) => setBusinessNumberOfDirectors(cleanNumericInput(event.target.value))}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder={`Enter number of ${memberLabelPlural.toLowerCase()}`}
                    onBlur={() => {
                      if (businessNumberOfDirectors.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessNumberOfDirectors: REQUIRED_FIELD_MESSAGE });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessNumberOfDirectors: undefined });
                      }
                    }}
                  />
                  {fieldErrors['businessNumberOfDirectors'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessNumberOfDirectors']}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="businessNumberOfAuthorisedSignatories" className="mb-3 block text-sm font-medium text-slate-700">
                    Number of authorised signatories <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessNumberOfAuthorisedSignatories"
                    type="number"
                    min="0"
                    value={businessNumberOfAuthorisedSignatories}
                    onChange={(event) => setBusinessNumberOfAuthorisedSignatories(cleanNumericInput(event.target.value))}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter number of authorised signatories"
                    onBlur={() => {
                      if (businessNumberOfAuthorisedSignatories.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessNumberOfAuthorisedSignatories: REQUIRED_FIELD_MESSAGE });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessNumberOfAuthorisedSignatories: undefined });
                      }
                    }}
                  />
                  {fieldErrors['businessNumberOfAuthorisedSignatories'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessNumberOfAuthorisedSignatories']}</p>
                  )}
                </div>
              </div>

              {Number(businessNumberOfDirectors) > 0 && (
                <div className="rounded-[13px] border border-[#D9DBF0] bg-white p-6 shadow-sm">
                  <div className="mb-6 flex items-center justify-between gap-4 rounded-[13px] border border-[#E5E7EB] bg-[#F8F5FF] p-4">
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{memberLabel} 1 details</p>
                      <p className="text-sm text-slate-500">Enter the {memberLabelLower}’s information and supporting documents.</p>
                    </div>
                    <span className="rounded-full bg-[#E9D5FF] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#6D28D9]">1 of {businessNumberOfDirectors}</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="directorTitle" className="mb-3 block text-sm font-medium text-slate-700">
                        Title <span className="text-[#C2410C]">*</span>
                      </label>
                      <select
                        id="directorTitle"
                        value={directorTitle}
                        onChange={(event) => setDirectorTitle(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      >
                        <option value="">Select title</option>
                        <option value="Mr">Mr</option>
                        <option value="Ms">Ms</option>
                        <option value="Mrs">Mrs</option>
                        <option value="Dr">Dr</option>
                        <option value="Prof">Prof</option>
                        <option value="Other">Other</option>
                      </select>
                      {fieldErrors['directorTitle'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorTitle']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="directorGender" className="mb-3 block text-sm font-medium text-slate-700">
                        Gender <span className="text-[#C2410C]">*</span>
                      </label>
                      <select
                        id="directorGender"
                        value={directorGender}
                        onChange={(event) => setDirectorGender(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      >
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                      {fieldErrors['directorGender'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorGender']}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="directorFullName" className="mb-3 block text-sm font-medium text-slate-700">
                        Full Name <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorFullName"
                        type="text"
                        value={directorFullName}
                        onChange={(event) => setDirectorFullName(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder="Enter full name"
                      />
                      {fieldErrors['directorFullName'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorFullName']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="directorSurname" className="mb-3 block text-sm font-medium text-slate-700">
                        Surname <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorSurname"
                        type="text"
                        value={directorSurname}
                        onChange={(event) => setDirectorSurname(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder="Enter surname"
                      />
                      {fieldErrors['directorSurname'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorSurname']}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="directorIdentificationType" className="mb-3 block text-sm font-medium text-slate-700">
                        ID type <span className="text-[#C2410C]">*</span>
                      </label>
                      <select
                        id="directorIdentificationType"
                        value={directorIdentificationType}
                        onChange={(event) => setDirectorIdentificationType(event.target.value as 'id' | 'passport')}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      >
                        <option value="id">South African ID</option>
                        <option value="passport">Passport</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="directorIDNumber" className="mb-3 block text-sm font-medium text-slate-700">
                        {directorIdentificationType === 'passport' ? 'Passport Number' : 'I.D Number'} <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorIDNumber"
                        type="text"
                        value={directorIDNumber}
                        onChange={(event) => setDirectorIDNumber(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder={directorIdentificationType === 'passport' ? 'Passport Number' : 'Enter ID number'}
                      />
                      {fieldErrors['directorIDNumber'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorIDNumber']}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="directorDOB" className="mb-3 block text-sm font-medium text-slate-700">
                        Date of birth <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorDOB"
                        type="date"
                        value={directorDOB}
                        onChange={(event) => setDirectorDOB(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      />
                      {fieldErrors['directorDOB'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorDOB']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="directorPhone" className="mb-3 block text-sm font-medium text-slate-700">
                        Phone number <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorPhone"
                        type="tel"
                        value={directorPhone}
                        onChange={(event) => setDirectorPhone(cleanNumericInput(event.target.value))}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder="Enter phone number"
                      />
                      {fieldErrors['directorPhone'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorPhone']}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="directorEmail" className="mb-3 block text-sm font-medium text-slate-700">
                        Email address <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorEmail"
                        type="email"
                        value={directorEmail}
                        onChange={(event) => setDirectorEmail(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder="Enter email address"
                      />
                      {directorEmail.trim() !== '' && !isValidEmail(directorEmail) && (
                        <p className="mt-2 text-sm text-rose-600">{INVALID_EMAIL_MESSAGE}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="directorOwnershipPercentage" className="mb-3 block text-sm font-medium text-slate-700">
                        Ownership percentage <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorOwnershipPercentage"
                        type="text"
                        value={directorOwnershipPercentage}
                        onChange={(event) => setDirectorOwnershipPercentage(cleanNumericInput(event.target.value))}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder="Enter ownership percentage"
                      />
                      {fieldErrors['directorOwnershipPercentage'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorOwnershipPercentage']}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="directorRole" className="mb-3 block text-sm font-medium text-slate-700">
                        Role <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorRole"
                        type="text"
                        value={directorRole}
                        onChange={(event) => setDirectorRole(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder="Enter role"
                      />
                      {fieldErrors['directorRole'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorRole']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="directorVotingRights" className="mb-3 block text-sm font-medium text-slate-700">
                        Voting rights <span className="text-[#C2410C]">*</span>
                      </label>
                      <input
                        id="directorVotingRights"
                        type="text"
                        value={directorVotingRights}
                        onChange={(event) => setDirectorVotingRights(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder="Enter voting rights"
                      />
                      {fieldErrors['directorVotingRights'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['directorVotingRights']}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 rounded-[13px] border border-[#E5E7EB] bg-[#F8F5FF] p-5">
                    <p className="text-sm font-semibold text-slate-900">Supporting documents</p>
                    <p className="mt-2 text-sm text-slate-500">Upload an ID document, selfie and proof of address for the director.</p>

                    <div className="mt-4 space-y-4">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">ID document <span className="text-[#C2410C]">*</span></label>
                        <label className="file-drop block rounded-[13px] border border-dashed border-[#C4B5FD] bg-white p-5 text-center text-sm text-slate-500 hover:border-[#A78BFA] hover:bg-[#FAF8FF] cursor-pointer">
                          <span>Upload ID document</span>
                          <input
                            type="file"
                            accept="image/*,application/pdf"
                            className="sr-only"
                            onChange={(event) => setDirectorIDDocumentFiles(Array.from(event.target.files ?? []))}
                          />
                        </label>
                        <FileUploadDisplay files={directorIDDocumentFiles} onRemove={(index) => setDirectorIDDocumentFiles(directorIDDocumentFiles.filter((_, idx) => idx !== index))} />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">Selfie <span className="text-[#C2410C]">*</span></label>
                        <label className="file-drop block rounded-[13px] border border-dashed border-[#C4B5FD] bg-white p-5 text-center text-sm text-slate-500 hover:border-[#A78BFA] hover:bg-[#FAF8FF] cursor-pointer">
                          <span>Upload selfie</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(event) => setDirectorIdSelfieFiles(Array.from(event.target.files ?? []))}
                          />
                        </label>
                        <FileUploadDisplay files={directorIdSelfieFiles} onRemove={(index) => setDirectorIdSelfieFiles(directorIdSelfieFiles.filter((_, idx) => idx !== index))} />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">Proof of address <span className="text-[#C2410C]">*</span></label>
                        <label className="file-drop block rounded-[13px] border border-dashed border-[#C4B5FD] bg-white p-5 text-center text-sm text-slate-500 hover:border-[#A78BFA] hover:bg-[#FAF8FF] cursor-pointer">
                          <span>Upload proof of address</span>
                          <input
                            type="file"
                            accept="image/*,application/pdf"
                            className="sr-only"
                            onChange={(event) => setDirectorProofAddressFiles(Array.from(event.target.files ?? []))}
                          />
                        </label>
                        <FileUploadDisplay files={directorProofAddressFiles} onRemove={(index) => setDirectorProofAddressFiles(directorProofAddressFiles.filter((_, idx) => idx !== index))} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        default:
          return (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="businessContactCountryCode" className="block text-sm font-medium text-slate-700">
                      Country Code
                    </label>
                    {renderTooltip('Select your business country')}
                  </div>
                  <select
                    id="businessContactCountryCode"
                    value={businessContactCountryDialCode}
                    onChange={(event) => setBusinessContactCountryDialCode(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    {phoneCountryOptions.map((option) => (
                      <option key={option.dialCode} value={option.dialCode}>
                        {option.dialCode}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="businessContactNumber" className="mb-3 block text-sm font-medium text-slate-700">
                    Business Contact Number <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessContactNumber"
                    type="tel"
                    value={businessContactNumber}
                    onChange={(event) => setBusinessContactNumber(cleanNumericInput(event.target.value))}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder={`Enter ${getPhoneDigitsForCountry(businessContactCountryDialCode)} digit number`}
                    onBlur={() => {
                      if (!businessNumberValid || businessContactNumber.trim() === '') {
                        setFieldErrors({ ...fieldErrors, businessContactNumber: 'Valid business contact number required' });
                      } else {
                        setFieldErrors({ ...fieldErrors, businessContactNumber: undefined });
                      }
                    }}
                  />
                  {fieldErrors['businessContactNumber'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessContactNumber']}</p>
                  )}
                  {!businessNumberValid && businessContactNumber.trim() !== '' && (
                    <p className="mt-2 text-sm text-rose-600">{PHONE_NUMBER_REQUIRED_MESSAGE(getPhoneDigitsForCountry(businessContactCountryDialCode))}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="businessContactEmail" className="mb-3 block text-sm font-medium text-slate-700">
                  Business Email Address <span className="text-[#C2410C]">*</span>
                </label>
                <input
                  id="businessContactEmail"
                  type="email"
                  value={businessContactEmail}
                  onChange={(event) => setBusinessContactEmail(event.target.value)}
                  required
                  className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  placeholder="Enter business email"
                  onBlur={() => {
                    if (!businessEmailValid || businessContactEmail.trim() === '') {
                      setFieldErrors({ ...fieldErrors, businessContactEmail: INVALID_EMAIL_MESSAGE });
                    } else {
                      setFieldErrors({ ...fieldErrors, businessContactEmail: undefined });
                    }
                  }}
                />
                {fieldErrors['businessContactEmail'] && (
                  <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessContactEmail']}</p>
                )}
                {!businessEmailValid && businessContactEmail.trim() !== '' && (
                  <p className="mt-2 text-sm text-rose-600">{INVALID_EMAIL_MESSAGE}</p>
                )}
              </div>

              {isPushaBusinessDetails ? (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <label htmlFor="businessIndustry" className="block text-sm font-medium text-slate-700">
                          Industry Type <span className="text-[#C2410C]">*</span>
                        </label>
                        {renderTooltip('Select the primary industry your business operates in')}
                      </div>
                      <select
                        id="businessIndustry"
                        value={businessIndustry}
                        onChange={(event) => setBusinessIndustry(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        onBlur={() => {
                          if (businessIndustry.trim() === '') {
                            setFieldErrors({ ...fieldErrors, businessIndustry: REQUIRED_FIELD_MESSAGE });
                          } else {
                            setFieldErrors({ ...fieldErrors, businessIndustry: undefined });
                          }
                        }}
                      >
                        <option value="" disabled>
                          Select industry
                        </option>
                        {industryOptions.map((industry) => (
                          <option key={industry} value={industry}>
                            {industry}
                          </option>
                        ))}
                      </select>
                      {fieldErrors['businessIndustry'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessIndustry']}</p>
                      )}
                    </div>
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <label htmlFor="businessTurnover" className="block text-sm font-medium text-slate-700">
                          Current Annual Turnover <span className="text-[#C2410C]">*</span>
                        </label>
                        {renderTooltip('Select your estimated annual revenue range')}
                      </div>
                      <select
                        id="businessTurnover"
                        value={businessTurnover}
                        onChange={(event) => setBusinessTurnover(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        onBlur={() => {
                          if (businessTurnover.trim() === '') {
                            setFieldErrors({ ...fieldErrors, businessTurnover: REQUIRED_FIELD_MESSAGE });
                          } else {
                            setFieldErrors({ ...fieldErrors, businessTurnover: undefined });
                          }
                        }}
                      >
                        <option value="" disabled>
                          Select annual turnover
                        </option>
                        {turnoverOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <label htmlFor="businessSourceOfIncome" className="mb-3 block text-sm font-medium text-slate-700">
                    Source of income <span className="text-[#C2410C]">*</span>
                  </label>
                  <select
                    id="businessSourceOfIncome"
                    value={businessSourceOfIncome}
                    onChange={(event) => setBusinessSourceOfIncome(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    <option value="" disabled>
                      Select source of income
                    </option>
                    {sourceOfIncomeOptions.map((source) => (
                      <option key={source} value={source}>
                        {source}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          );
      }
    })();
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Business Details</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Tell us about your business so we can continue with your account setup.</p>
              </div>

              <div className="mt-10" onBlur={handleFormBlurCapture}>
                <div className="rounded-[13px] border border-[#EAE5FF] bg-[#F6F0FF] p-6">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#662E91]">{businessStepTitles[businessDetailsStep].label}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{businessStepTitles[businessDetailsStep].description}</p>
                </div>

                <div className="mt-8 space-y-8">
                  {businessDetailsStepContent}
                </div>

                {businessMissingFields.length > 0 && (
                  <div className="mt-6 rounded-[13px] border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                    {renderMissingFields(businessMissingFields)}
                  </div>
                )}

                <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      if (businessDetailsStep === 'details') {
                        setShowBusinessDetailsPage(false);
                        setShowDirectorsDetailsPage(true);
                      } else if (businessDetailsStep === 'address') {
                        setBusinessDetailsStep('details');
                      } else {
                        setBusinessDetailsStep('address');
                      }
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    {businessDetailsStep === 'details' ? 'Previous' : 'Back'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (businessDetailsStep === 'details') {
                        setBusinessDetailsStep('address');
                      } else if (businessDetailsStep === 'address') {
                        setBusinessDetailsStep('compliance');
                      } else {
                        setShowBusinessDetailsPage(false);
                        setShowBusinessComplianceDocumentsPage(true);
                      }
                    }}
                    disabled={!canProceedToNextStep}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canProceedToNextStep ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Business information</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Fast approval</p>
                    <p className="mt-1 text-sm text-slate-200">Providing your business details helps us process your account faster.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Official registration</p>
                    <p className="mt-1 text-sm text-slate-200">Your business registration and tax information is modernized for compliance.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Reliable setup</p>
                    <p className="mt-1 text-sm text-slate-200">We use this data to ensure your business account is set up correctly.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showBusinessContactDetailsPage) {
    const businessNumberValid = isValidPhoneNumber(businessContactNumber, businessContactCountryDialCode);
    const businessEmailValid = isValidEmail(businessContactEmail);
    const canContinue = businessNumberValid && businessEmailValid && businessStreetAddress.trim() !== '';
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Business Contact Details</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Provide your business contact details so we can communicate about your account and transaction updates.</p>
              </div>

              <div className="mt-10 space-y-8" onBlur={handleFormBlurCapture}>
                <div>
                  <label className="mb-3 block text-sm font-medium text-slate-700">
                    Business Contact Number <span className="text-[#C2410C]">*</span>
                  </label>
                  <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
                    <div>
                      <label htmlFor="businessContactCountryCode" className="mb-3 block text-sm font-medium text-slate-700">
                        Country Code
                      </label>
                      <select
                        id="businessContactCountryCode"
                        value={businessContactCountryDialCode}
                        onChange={(event) => setBusinessContactCountryDialCode(event.target.value)}
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      >
                        {phoneCountryOptions.map((option) => (
                          <option key={option.dialCode} value={option.dialCode}>
                            {option.dialCode}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="businessContactNumber" className="mb-3 block text-sm font-medium text-slate-700 invisible">Business contact number</label>
                      <input
                        id="businessContactNumber"
                        type="tel"
                        value={businessContactNumber}
                        onChange={(event) => setBusinessContactNumber(cleanNumericInput(event.target.value))}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                        placeholder={`Enter ${getPhoneDigitsForCountry(businessContactCountryDialCode)} digit number`}
                      />
                      {fieldErrors['businessContactNumber'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessContactNumber']}</p>
                      )}
                    </div>
                  </div>
                  {!businessNumberValid && businessContactNumber.trim() !== '' && (
                    <p className="mt-2 text-sm text-rose-600">{PHONE_NUMBER_REQUIRED_MESSAGE(getPhoneDigitsForCountry(businessContactCountryDialCode))}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessContactEmail" className="mb-3 block text-sm font-medium text-slate-700">
                    Business Email Address <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="businessContactEmail"
                    type="email"
                    value={businessContactEmail}
                    onChange={(event) => setBusinessContactEmail(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter business email"
                  />
                  {fieldErrors['businessContactEmail'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessContactEmail']}</p>
                  )}
                  {!businessEmailValid && businessContactEmail.trim() !== '' && (
                    <p className="mt-2 text-sm text-rose-600">{INVALID_EMAIL_MESSAGE}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessStreetAddress" className="mb-3 block text-sm font-medium text-slate-700">
                    Street Address <span className="text-[#C2410C]">*</span>
                  </label>
                    <input
                      id="businessStreetAddress"
                      type="text"
                      value={businessStreetAddress}
                      onChange={(event) => setBusinessStreetAddress(event.target.value)}
                      required
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter street address"
                    />
                    {fieldErrors['businessStreetAddress'] && (
                      <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessStreetAddress']}</p>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="businessSuburb" className="mb-3 block text-sm font-medium text-slate-700">
                      Suburb
                    </label>
                    <input
                      id="businessSuburb"
                      type="text"
                      value={businessSuburb}
                      onChange={(event) => setBusinessSuburb(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter suburb"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessCity" className="mb-3 block text-sm font-medium text-slate-700">
                      City
                    </label>
                    <input
                      id="businessCity"
                      type="text"
                      value={businessCity}
                      onChange={(event) => setBusinessCity(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter city"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="businessProvince" className="mb-3 block text-sm font-medium text-slate-700">
                    Province
                  </label>
                  <select
                    id="businessProvince"
                    value={businessProvince}
                    onChange={(event) => setBusinessProvince(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  >
                    <option value="" disabled>
                      Select province
                    </option>
                    {southAfricanProvinces.map((province) => (
                      <option key={province} value={province}>
                        {province}
                      </option>
                    ))}
                  </select>
                  {fieldErrors['businessTurnover'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['businessTurnover']}</p>
                  )}
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowBusinessContactDetailsPage(false);
                      setShowBusinessComplianceDocumentsPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowBusinessContactDetailsPage(false);
                      setShowSignatoryComplianceDocumentsPage(true);
                    }}
                    disabled={!canContinue}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                { !canContinue && renderMissingFields([
                  !businessNumberValid || businessContactNumber.trim() === '' ? 'Business contact number' : '',
                  !businessEmailValid || businessContactEmail.trim() === '' ? 'Business email' : '',
                  businessStreetAddress.trim() === '' ? 'Business street address' : '',
                ].filter(Boolean)) }
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Business contact</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Reliable contact</p>
                    <p className="mt-1 text-sm text-slate-200">We need your business contact details for account updates and notices.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Clear communication</p>
                    <p className="mt-1 text-sm text-slate-200">We'll use these details to keep your business account in good standing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Secure updates</p>
                    <p className="mt-1 text-sm text-slate-200">Your contact details are stored securely for verified communication.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showBusinessComplianceDocumentsPage) {
    const canContinue = selectedBusinessType === 'sole-proprietor'
      ? businessProofAddressFiles.length > 0 && businessMOIFiles.length > 0 && businessUBOMandateFiles.length > 0
      : selectedBusinessType === 'ngo'
        ? businessProofAddressFiles.length > 0 && businessSocialServicesRegistrationFiles.length > 0 && businessTaxExemptionDocumentFiles.length > 0 && businessConstitutionDocumentFiles.length > 0 && businessMOIFiles.length > 0 && businessUBOMandateFiles.length > 0
        : businessProofAddressFiles.length > 0 && businessCKCertificateFiles.length > 0 && businessTaxClearanceFiles.length > 0 && businessMOIFiles.length > 0 && businessUBOMandateFiles.length > 0;
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Business Compliance Documents</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Upload the required business compliance documents to continue.</p>
              </div>

              <div className="mt-10 space-y-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label htmlFor="businessProofAddress" className="file-drop">
                    <span className="mb-3 block text-sm font-medium text-slate-700">Business Proof Address</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="file-drop-description">
                      <p className="title">Drag & Drop or choose files to upload</p>
                      <p className="hint">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="businessProofAddress"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setBusinessProofAddressFiles(files);
                        setBusinessProofAddressFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>

                  <label htmlFor="businessMOI" className="file-drop">
                    <span className="mb-3 block text-sm font-medium text-slate-700">Memorandum of Incorporation (MOI)</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="file-drop-description">
                      <p className="title">Drag & Drop or choose files to upload</p>
                      <p className="hint">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="businessMOI"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setBusinessMOIFiles(files);
                        setBusinessMOIFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>

                  <label htmlFor="businessUBOMandate" className="file-drop">
                    <span className="mb-3 block text-sm font-medium text-slate-700">UBO Mandate</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                    </svg>
                    <div className="file-drop-description">
                      <p className="title">Drag & Drop or choose files to upload</p>
                      <p className="hint">Select zip, JPEG, PNG or PDF</p>
                    </div>
                    <input
                      id="businessUBOMandate"
                      type="file"
                      multiple
                      accept=".zip,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(event) => {
                        const files = Array.from(event.target.files ?? []);
                        setBusinessUBOMandateFiles(files);
                        setBusinessUBOMandateFileNames(files.map((file) => file.name));
                      }}
                    />
                  </label>

                  {selectedBusinessType !== 'sole-proprietor' && selectedBusinessType !== 'ngo' && (
                    <label htmlFor="businessCKCertificate" className="file-drop">
                      <span className="mb-3 block text-sm font-medium text-slate-700">CK Certificate</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                      </svg>
                      <div className="file-drop-description">
                        <p className="title">Drag & Drop or choose files to upload</p>
                        <p className="hint">Select zip, JPEG, PNG or PDF</p>
                      </div>
                      <input
                        id="businessCKCertificate"
                        type="file"
                        multiple
                        accept=".zip,image/jpeg,image/png,application/pdf"
                        className="sr-only"
                        onChange={(event) => {
                          const files = Array.from(event.target.files ?? []);
                          setBusinessCKCertificateFiles(files);
                          setBusinessCKCertificateFileNames(files.map((file) => file.name));
                        }}
                      />
                    </label>
                  )}
                </div>

                <FileUploadDisplay files={businessProofAddressFiles} onRemove={removeBusinessProofAddressFile} />
                <FileUploadDisplay files={businessMOIFiles} onRemove={removeBusinessMOIFile} />
                <FileUploadDisplay files={businessUBOMandateFiles} onRemove={removeBusinessUBOMandateFile} />
                {selectedBusinessType !== 'sole-proprietor' && selectedBusinessType !== 'ngo' && (
                  <FileUploadDisplay files={businessCKCertificateFiles} onRemove={removeBusinessCKCertificateFile} />
                )}

                {selectedBusinessType === 'sole-proprietor' ? (
                  <>
                    <label htmlFor="businessTaxExemptionLetter" className="file-drop">
                      <span className="mb-3 block text-sm font-medium text-slate-700">Tax Exemption letter (optional)</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                      </svg>
                      <div className="file-drop-description">
                        <p className="title">Drag & Drop or choose files to upload</p>
                        <p className="hint">Select zip, JPEG, PNG or PDF</p>
                      </div>
                      <input
                        id="businessTaxExemptionLetter"
                        type="file"
                        multiple
                        accept=".zip,image/jpeg,image/png,application/pdf"
                        className="sr-only"
                        onChange={(event) => {
                          const files = Array.from(event.target.files ?? []);
                          setBusinessTaxExemptionLetterFiles(files);
                          setBusinessTaxExemptionLetterFileNames(files.map((file) => file.name));
                        }}
                      />
                    </label>
                    <FileUploadDisplay files={businessTaxExemptionLetterFiles} onRemove={removeBusinessTaxExemptionLetterFile} />
                  </>
                ) : selectedBusinessType === 'ngo' ? (
                  <>
                    <label htmlFor="businessSocialServicesRegistration" className="file-drop">
                      <span className="mb-3 block text-sm font-medium text-slate-700">Social services registration</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                      </svg>
                      <div className="file-drop-description">
                        <p className="title">Drag & Drop or choose files to upload</p>
                        <p className="hint">Select zip, JPEG, PNG or PDF</p>
                      </div>
                      <input
                        id="businessSocialServicesRegistration"
                        type="file"
                        multiple
                        accept=".zip,image/jpeg,image/png,application/pdf"
                        className="sr-only"
                        onChange={(event) => {
                          const files = Array.from(event.target.files ?? []);
                          setBusinessSocialServicesRegistrationFiles(files);
                          setBusinessSocialServicesRegistrationFileNames(files.map((file) => file.name));
                        }}
                      />
                    </label>
                    <FileUploadDisplay files={businessSocialServicesRegistrationFiles} onRemove={removeBusinessSocialServicesRegistrationFile} />

                    <label htmlFor="businessTaxExemptionDocument" className="file-drop">
                      <span className="mb-3 block text-sm font-medium text-slate-700">Tax exemption document</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                      </svg>
                      <div className="file-drop-description">
                        <p className="title">Drag & Drop or choose files to upload</p>
                        <p className="hint">Select zip, JPEG, PNG or PDF</p>
                      </div>
                      <input
                        id="businessTaxExemptionDocument"
                        type="file"
                        multiple
                        accept=".zip,image/jpeg,image/png,application/pdf"
                        className="sr-only"
                        onChange={(event) => {
                          const files = Array.from(event.target.files ?? []);
                          setBusinessTaxExemptionDocumentFiles(files);
                          setBusinessTaxExemptionDocumentFileNames(files.map((file) => file.name));
                        }}
                      />
                    </label>
                    <FileUploadDisplay files={businessTaxExemptionDocumentFiles} onRemove={removeBusinessTaxExemptionDocumentFile} />

                    <label htmlFor="businessConstitutionDocument" className="file-drop">
                      <span className="mb-3 block text-sm font-medium text-slate-700">Constitution Document</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                      </svg>
                      <div className="file-drop-description">
                        <p className="title">Drag & Drop or choose files to upload</p>
                        <p className="hint">Select zip, JPEG, PNG or PDF</p>
                      </div>
                      <input
                        id="businessConstitutionDocument"
                        type="file"
                        multiple
                        accept=".zip,image/jpeg,image/png,application/pdf"
                        className="sr-only"
                        onChange={(event) => {
                          const files = Array.from(event.target.files ?? []);
                          setBusinessConstitutionDocumentFiles(files);
                          setBusinessConstitutionDocumentFileNames(files.map((file) => file.name));
                        }}
                      />
                    </label>
                    <FileUploadDisplay files={businessConstitutionDocumentFiles} onRemove={removeBusinessConstitutionDocumentFile} />
                  </>
                ) : (
                  <>

                    <label htmlFor="businessTaxClearance" className="file-drop">
                      <span className="mb-3 block text-sm font-medium text-slate-700">Tax Clearance Certificate</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                      </svg>
                      <div className="file-drop-description">
                        <p className="title">Drag & Drop or choose files to upload</p>
                        <p className="hint">Select zip, JPEG, PNG or PDF</p>
                      </div>
                      <input
                        id="businessTaxClearance"
                        type="file"
                        multiple
                        accept=".zip,image/jpeg,image/png,application/pdf"
                        className="sr-only"
                        onChange={(event) => {
                          const files = Array.from(event.target.files ?? []);
                          setBusinessTaxClearanceFiles(files);
                          setBusinessTaxClearanceFileNames(files.map((file) => file.name));
                        }}
                      />
                    </label>
                    <FileUploadDisplay files={businessTaxClearanceFiles} onRemove={removeBusinessTaxClearanceFile} />
                  </>
                )}

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowBusinessComplianceDocumentsPage(false);
                      setShowBusinessDetailsPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowBusinessComplianceDocumentsPage(false);
                      setShowBusinessContactDetailsPage(false);
                      // Skip UBO and authorised signatory for Pusha / sole-proprietor flows
                      if (selectedBusinessType === 'sole-proprietor' || selectedSoleAccount === 'pusha') {
                        setShowTermsPage(true);
                      } else {
                        setShowAuthorisedSignatoryPage(true);
                      }
                    }}
                    disabled={!canContinue}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Business compliance uploads</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Document readiness</p>
                    <p className="mt-1 text-sm text-slate-200">Have your business compliance files ready for upload.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Accepted formats</p>
                    <p className="mt-1 text-sm text-slate-200">Upload ZIP, JPEG, PNG or PDF files for each document.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Verified security</p>
                    <p className="mt-1 text-sm text-slate-200">Your uploads are handled with secure onboarding controls.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showSignatoryComplianceDocumentsPage) {
    const canContinue = signatoryProofIdentityFiles.length > 0 && signatoryProofAddressFiles.length > 0;
    const isSAIDSignatory = signatoryPrefilledFromID || (signatoryIdNumber.trim() !== '' && /^\d{13}$/.test(signatoryIdNumber.trim()));
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Signatory Compliance Documents</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Upload the signatory documents required for authorised representative checks.</p>
              </div>

              <div className="mt-10 space-y-8">
                <label htmlFor="signatoryProofIdentity" className="file-drop">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="block text-sm font-medium text-slate-700">Upload Signatory Proof Identity</span>
                    {renderTooltip('(upload back and front of your ID)')}
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                  </svg>
                  <div className="file-drop-description">
                    <p className="title">Drag & Drop or choose files to upload</p>
                    <p className="hint">Select zip, JPEG, PNG or PDF</p>
                  </div>
                  <input
                    id="signatoryProofIdentity"
                    type="file"
                    multiple
                    accept=".zip,image/jpeg,image/png,application/pdf"
                    className="sr-only"
                    onChange={(event) => {
                      const files = Array.from(event.target.files ?? []);
                      setSignatoryProofIdentityFiles(files);
                      setSignatoryProofIdentityFileNames(files.map((file) => file.name));
                    }}
                  />
                </label>
                <FileUploadDisplay files={signatoryProofIdentityFiles} onRemove={removeSignatoryProofIdentityFile} />

                {!isSAIDSignatory && (
                  <>
                    <label htmlFor="signatoryWorkPermit" className="file-drop">
                      <span className="mb-3 block text-sm font-medium text-slate-700">Upload Signatory Work Permit (optional)</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                      </svg>
                      <div className="file-drop-description">
                        <p className="title">Drag & Drop or choose files to upload</p>
                        <p className="hint">Select zip, JPEG, PNG or PDF</p>
                      </div>
                      <input
                        id="signatoryWorkPermit"
                        type="file"
                        multiple
                        accept=".zip,image/jpeg,image/png,application/pdf"
                        className="sr-only"
                        onChange={(event) => {
                          const files = Array.from(event.target.files ?? []);
                          setSignatoryWorkPermitFiles(files);
                          setSignatoryWorkPermitFileNames(files.map((file) => file.name));
                        }}
                      />
                    </label>
                    <FileUploadDisplay files={signatoryWorkPermitFiles} onRemove={removeSignatoryWorkPermitFile} />
                  </>
                )}

                <label htmlFor="signatoryProofAddress" className="file-drop">
                  <span className="mb-3 block text-sm font-medium text-slate-700">Upload Signatory Proof Address</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                  </svg>
                  <div className="file-drop-description">
                    <p className="title">Drag & Drop or choose files to upload</p>
                    <p className="hint">Select zip, JPEG, PNG or PDF</p>
                  </div>
                  <input
                    id="signatoryProofAddress"
                    type="file"
                    multiple
                    accept=".zip,image/jpeg,image/png,application/pdf"
                    className="sr-only"
                    onChange={(event) => {
                      const files = Array.from(event.target.files ?? []);
                      setSignatoryProofAddressFiles(files);
                      setSignatoryProofAddressFileNames(files.map((file) => file.name));
                    }}
                  />
                </label>
                <FileUploadDisplay files={signatoryProofAddressFiles} onRemove={removeSignatoryProofAddressFile} />

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSignatoryComplianceDocumentsPage(false);
                      setShowBusinessContactDetailsPage(true);
                      setShowBusinessComplianceDocumentsPage(false);
                      setShowBusinessPage(false);
                      setShowAuthorisedSignatoryPage(false);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSignatoryComplianceDocumentsPage(false);
                      setShowUBOOwnershipPage(false);
                      setShowUBOAgreementPage(false);
                      setShowReviewPage(false);
                      setShowAuthorisedSignatoryPage(false);
                      if (shouldSkipUBOFlow) {
                        clearAllPageFlags();
                        setShowTermsPage(true);
                      } else {
                        setShowUBOOwnershipPage(true);
                      }
                      setShowBusinessPage(false);
                      setShowBusinessComplianceDocumentsPage(false);
                      setShowBusinessContactDetailsPage(false);
                      setShowBusinessDetailsPage(false);
                      setShowDirectorsDetailsPage(false);
                      setShowLoginDetailsPage(false);
                      setShowOTPPage(false);
                      setShowContactDetailsPage(false);
                      setShowBiometricsPage(false);
                      setShowVisaWorkPermitPage(false);
                      setShowPassportDetailsPage(false);
                      setShowSouthAfricanIDPage(false);
                      setShowOwnerIdentificationPage(false);
                      setShowCloseCorporationCreatePage(false);
                    }}
                    disabled={!canContinue}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Authorised signatory</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Ready to verify</p>
                    <p className="mt-1 text-sm text-slate-200">Upload documents for the authorised signatory to complete this account setup.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Identity confirmed</p>
                    <p className="mt-1 text-sm text-slate-200">We need the authorised signatory's identity and contact details.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Secure process</p>
                    <p className="mt-1 text-sm text-slate-200">The authorised signatory details stay private and secure.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }


  if (showUBOOwnershipPage) {
    const parsedDirectorCount = Number(uboNumberOfDirectors);
    const validDirectorCount = uboNumberOfDirectors.trim() !== '' && !Number.isNaN(parsedDirectorCount) && parsedDirectorCount > 0;
    const canContinue = validDirectorCount && uboOwners.every((owner) => {
      const hasStakeholder = owner.stakeholderType.trim() !== '';
      const hasOwnership = isValidPercentage(owner.ownershipPercentage);
      const hasDocuments = owner.documents.length > 0;
      const hasHoldingIdPhoto = owner.stakeholderType === 'Company' ? true : owner.holdingIdPhoto.length > 0;
      if (!hasStakeholder || !hasOwnership || !hasDocuments || !hasHoldingIdPhoto) return false;
      if (owner.stakeholderType === 'Company') {
        return (owner.name || '').toString().trim() !== '' && (owner.companyRegistrationNumber || '').toString().trim() !== '';
      }
      return (owner.name || '').toString().trim() !== '';
    });
    const canAddMore = validDirectorCount && uboOwners.length < parsedDirectorCount;
    const pasteSavedDirectorDetailsToOwner = (ownerId: number) => {
      if (!savedDirectorDetails) return;
      setUboOwners((owners) => owners.map((item) => item.id === ownerId
        ? {
          ...item,
          stakeholderType: item.stakeholderType || (isMemberBasedBusiness ? 'Member' : 'Director'),
          name: savedDirectorDetails.fullName,
          collapsed: false,
        }
        : item));
    };
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Ultimate Beneficial Ownership</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">{isMemberBasedBusiness ? 'Enter the ownership details for the members, shareholders and beneficial owners.' : 'Enter the ownership details for the directors, shareholders and beneficial owners.'}</p>
              </div>

              <div className="mt-10 space-y-8">
                <div className="space-y-3">
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="uboDirectorsCount" className="block text-sm font-medium text-slate-700">
                      {isMemberBasedBusiness ? 'Number of Members' : 'Number of Directors'} <span className="text-[#C2410C]">*</span>
                    </label>
                    {renderTooltip(isMemberBasedBusiness ? 'Enter the total number of members for this business' : 'Enter the total number of directors for this business')}
                  </div>
                  <input
                    id="uboDirectorsCount"
                    type="text"
                    value={uboNumberOfDirectors}
                    onChange={(event) => setUboNumberOfDirectors(cleanNumericInput(event.target.value))}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder={isMemberBasedBusiness ? 'Enter number of members' : 'Enter number of directors'}
                  />
                </div>

                {uboOwners.map((owner, index) => {
                  const isComplete = owner.name.trim() !== '' && owner.stakeholderType.trim() !== '' && owner.ownershipPercentage.trim() !== '' && owner.documents.length > 0;
                  const isExpanded = owner.id === expandedUboOwnerId || (!isComplete && !owner.collapsed);

                  return (
                    <div key={owner.id} className="space-y-5 border border-[#EAE5FF] rounded-[13px] bg-white p-6">
                      {isExpanded ? (
                        <div className="space-y-4">
                          <div>
                            <div className="mb-3 flex items-center gap-2">
                              <label htmlFor={`uboStakeholder-${owner.id}`} className="block text-sm font-medium text-slate-700">
                                Stakeholder Type <span className="text-[#C2410C]">*</span>
                              </label>
                              {renderTooltip('Select the type of stakeholder (Company, Director, Shareholder or Non Director)')}
                            </div>
                            <select
                              id={`uboStakeholder-${owner.id}`}
                              value={owner.stakeholderType}
                              onChange={(event) => {
                                setExpandedUboOwnerId(owner.id);
                                setUboOwners(uboOwners.map((item) => item.id === owner.id ? { ...item, stakeholderType: event.target.value, collapsed: false } : item));
                              }}
                              className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                            >
                              <option value="" disabled>Select stakeholder type</option>
                              <option value="Company">{selectedBusinessType === 'close-corporation' ? 'Close Corporation' : selectedBusinessType === 'npo' ? 'Cooperative' : 'Company'}</option>
                              {isMemberBasedBusiness ? (
                                <option value="Member">Member</option>
                              ) : (
                                <option value="Director">Director</option>
                              )}
                              <option value="Shareholder">Shareholder</option>
                              <option value="Non Director">Non Director</option>
                            </select>
                          </div>
                          <div>
                            <div className="mb-3 flex items-center gap-2">
                              <label htmlFor={`uboName-${owner.id}`} className="block text-sm font-medium text-slate-700">
                                {owner.stakeholderType === 'Company' ? 'Registered Name' : 'Name & Surname'} <span className="text-[#C2410C]">*</span>
                              </label>
                              {renderTooltip(owner.stakeholderType === 'Company' ? 'Enter the company registered name' : 'Enter the full name of the individual stakeholder')}
                            </div>
                            <div className="flex flex-col gap-3">
                              <input
                                id={`uboName-${owner.id}`}
                                type="text"
                                value={owner.name}
                                onChange={(event) => {
                                  setExpandedUboOwnerId(owner.id);
                                  setUboOwners(uboOwners.map((item) => item.id === owner.id ? { ...item, name: event.target.value, collapsed: false } : item));
                                }}
                                className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                                placeholder={owner.stakeholderType === 'Company' ? 'Enter registered company name' : 'Enter name and surname'}
                              />
                              {savedDirectorDetails && owner.stakeholderType !== 'Company' && (
                                <button
                                  type="button"
                                  onClick={() => pasteSavedDirectorDetailsToOwner(owner.id)}
                                  className="self-start rounded-[13px] border border-[#662E91] bg-white px-4 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                                >
                                  Paste saved director details
                                </button>
                              )}
                            </div>
                          </div>
                          {owner.stakeholderType === 'Company' && (
                            <div>
                              <div className="mb-3 flex items-center gap-2">
                                <label htmlFor={`uboCompanyReg-${owner.id}`} className="block text-sm font-medium text-slate-700">
                                  Company Registration Number <span className="text-[#C2410C]">*</span>
                                </label>
                                {renderTooltip('Provide the official company registration number for verification')}
                              </div>
                              <input
                                id={`uboCompanyReg-${owner.id}`}
                                type="text"
                                value={owner.companyRegistrationNumber || ''}
                                onChange={(event) => {
                                  const cleaned = cleanNumericInput(event.target.value);
                                  setExpandedUboOwnerId(owner.id);
                                  setUboOwners(uboOwners.map((item) => item.id === owner.id ? { ...item, companyRegistrationNumber: cleaned, collapsed: false } : item));
                                }}
                                className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                                placeholder="Enter company registration number"
                              />
                            </div>
                          )}
                          <div>
                            <div className="mb-3 flex items-center gap-2">
                              <label htmlFor={`uboOwnership-${owner.id}`} className="block text-sm font-medium text-slate-700">
                                Ownership Percentage <span className="text-[#C2410C]">*</span>
                              </label>
                              {renderTooltip('Enter the stakeholder ownership as a percentage (e.g., 25)')}
                            </div>
                            <input
                              id={`uboOwnership-${owner.id}`}
                              type="text"
                              value={owner.ownershipPercentage}
                              onChange={(event) => {
                                const cleaned = cleanNumericInput(event.target.value);
                                setExpandedUboOwnerId(owner.id);
                                setUboOwners(uboOwners.map((item) => item.id === owner.id ? { ...item, ownershipPercentage: cleaned, collapsed: false } : item));
                              }}
                              className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                              placeholder="Enter ownership percentage"
                            />
                            {owner.ownershipPercentage.trim() !== '' && !isValidPercentage(owner.ownershipPercentage) && (
                              <p className="mt-2 text-sm text-rose-600">{INVALID_OWNERSHIP_PERCENTAGE_MESSAGE}</p>
                            )}
                          </div>
                          <label htmlFor={`uboStakeholderDocs-${owner.id}`} className="file-drop">
                            <span className="mb-3 text-sm font-semibold text-slate-700">Upload UBO documents for {owner.name || `stakeholder ${index + 1}`}</span>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19.5C3 19.7761 3.22386 20 3.5 20H20.5C20.7761 20 21 19.7761 21 19.5V16.5M16.5 10.5L12 6L7.5 10.5M12 6V16.5" />
                            </svg>
                            <div className="file-drop-description">
                              <p className="title">Drag & Drop or choose files to upload</p>
                              <p className="hint">Upload ID, proof of address and ownership evidence for this stakeholder.</p>
                            </div>
                            <input
                              id={`uboStakeholderDocs-${owner.id}`}
                              type="file"
                              accept=".zip,image/jpeg,image/png,application/pdf"
                              multiple
                              className="sr-only"
                              onChange={(event) => {
                                const files = Array.from(event.target.files ?? []);
                                setExpandedUboOwnerId(owner.id);
                                setUboOwners(uboOwners.map((item) => item.id === owner.id ? { ...item, documents: files, collapsed: false } : item));
                              }}
                            />
                          </label>
                          <FileUploadDisplay files={owner.documents} onRemove={(index) => setUboOwners(uboOwners.map((item) => item.id === owner.id ? { ...item, documents: item.documents.filter((_, i) => i !== index), collapsed: false } : item))} />

                          {owner.stakeholderType !== 'Company' && (
                            <>
                              <label htmlFor={`uboHoldingIdPhoto-${owner.id}`} className="file-drop">
                                <span className="mb-3 text-sm font-semibold text-slate-700">Upload photo of stakeholder holding their ID</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#7C3AED" className="h-10 w-10">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l5-5 5 5m-5-5v10" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
                                </svg>
                                <div className="file-drop-description">
                                  <p className="title">Choose an image</p>
                                  <p className="hint">Upload a photo of the stakeholder holding their ID document.</p>
                                </div>
                                <input
                                  id={`uboHoldingIdPhoto-${owner.id}`}
                                  type="file"
                                  accept="image/jpeg,image/png"
                                  className="sr-only"
                                  onChange={(event) => {
                                    const files = Array.from(event.target.files ?? []);
                                    setExpandedUboOwnerId(owner.id);
                                    setUboOwners(uboOwners.map((item) => item.id === owner.id ? { ...item, holdingIdPhoto: files, collapsed: false } : item));
                                  }}
                                />
                              </label>
                              <FileUploadDisplay files={owner.holdingIdPhoto} onRemove={(index) => setUboOwners(uboOwners.map((item) => item.id === owner.id ? { ...item, holdingIdPhoto: item.holdingIdPhoto.filter((_, i) => i !== index), collapsed: false } : item))} />
                            </>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center justify-between rounded-[13px] border border-[#E5E7EB] bg-slate-50 p-5">
                          <div>
                            <p className="font-semibold text-slate-900">{owner.name || `Stakeholder ${index + 1}`}</p>
                            <p className="text-sm text-slate-600">Role: {owner.stakeholderType}</p>
                            <p className="text-sm text-slate-600">Ownership: {owner.ownershipPercentage}</p>
                            {owner.stakeholderType === 'Company' && (
                              <p className="text-sm text-slate-600">Company Reg No: {owner.companyRegistrationNumber || 'Not provided'}</p>
                            )}
                            <p className="text-sm text-slate-600">Documents uploaded: {owner.documents.length}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setExpandedUboOwnerId(owner.id)}
                            className="rounded-[13px] border border-[#662E91] bg-white px-4 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    const nextOwner = { id: Date.now(), stakeholderType: '', name: '', companyRegistrationNumber: '', ownershipPercentage: '', documents: [] as File[], holdingIdPhoto: [] as File[], collapsed: false };
                    // collapse all existing owners and add the new one
                    setUboOwners(uboOwners.map((o) => ({ ...o, collapsed: true })).concat(nextOwner));
                    setExpandedUboOwnerId(nextOwner.id);
                  }}
                  disabled={!canAddMore}
                  className={`inline-flex items-center justify-center gap-2 rounded-[13px] border px-6 py-3 text-sm font-semibold transition ${canAddMore ? 'border-[#662E91] bg-white text-[#662E91] hover:bg-[#F6EEFF]' : 'border-slate-300 bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                >
                  <span className="text-xl">+</span>
                  Add More
                </button>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowUBOOwnershipPage(false);
                      setShowSignatoryComplianceDocumentsPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowUBOOwnershipPage(false);
                      setShowUBOAgreementPage(true);
                    }}
                    disabled={!canContinue}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Ultimate Beneficial Ownership</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Ownership information</p>
                    <p className="mt-1 text-sm text-slate-200">Capture all required ownership details for compliance.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Multiple owners</p>
                    <p className="mt-1 text-sm text-slate-200">Add more beneficial owners where needed.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Compliance verified</p>
                    <p className="mt-1 text-sm text-slate-200">Your UBO information remains secure and confidential.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showUBOAgreementPage) {
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}
              
              <div className="mt-10">
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">UBO Agreement</h1>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Please read and accept the Ultimate Beneficial Ownership terms and conditions before continuing.
                </p>
              </div>

              <div className="mt-8 rounded-[13px] border border-[#EAE5FF] bg-[#F9F5FF] p-6">
                <label className="inline-flex items-start gap-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={uboAgreementConfirmed}
                    onChange={(event) => setUboAgreementConfirmed(event.target.checked)}
                    className="mt-1 h-5 w-5 rounded border-[#E5E7EB] text-[#662E91] focus:ring-[#662E91]"
                  />
                  <span>
                    I confirm that I have read and accept the UBO terms and conditions and that the information provided about directors, shareholders, and beneficial owners is accurate.
                  </span>
                </label>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowUBOAgreementPage(false);
                    setShowUBOOwnershipPage(true);
                  }}
                  className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowUBOAgreementPage(false);
                    setShowReviewPage(true);
                    setShowUBOOwnershipPage(false);
                    setShowSignatoryComplianceDocumentsPage(false);
                  }}
                  disabled={!uboAgreementConfirmed}
                  className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${uboAgreementConfirmed ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                >
                  Agree & Continue
                </button>
              </div>
              {renderSaveForLater()}
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Ultimate Beneficial Ownership</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                <p>Please read and accept the Ultimate Beneficial Ownership terms and conditions before continuing. These terms govern your obligations for providing ownership and control information for the account.</p>
                <p>The information you provide may be verified for regulatory and compliance purposes. False or incomplete information may result in delays, rejection, account suspension, or reporting to authorities.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showReviewPage) {
    const canContinue = uboOwners.length > 0 && uboOwners.every((owner) => {
      const hasStakeholder = owner.stakeholderType.trim() !== '';
      const hasOwnership = owner.ownershipPercentage.trim() !== '';
      const hasDocuments = owner.documents.length > 0;
      if (!hasStakeholder || !hasOwnership || !hasDocuments) return false;
      if (owner.stakeholderType === 'Company') {
        return (owner.name || '').toString().trim() !== '' && (owner.companyRegistrationNumber || '').toString().trim() !== '';
      }
      return (owner.name || '').toString().trim() !== '';
    });
    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">
                <div className="flex items-center gap-2">
                  <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Review</h1>
                  {renderTooltip('Confirm all stakeholder and business details; missing documents will be highlighted')}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-500">Confirm your UBO and business details before moving to the authorised signatory step.</p>
              </div>

              <div className="mt-10 space-y-6">
                <div className="rounded-[13px] border border-[#EAE5FF] bg-[#F9F5FF] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">Ultimate Beneficial Ownership</h2>
                      <p className="mt-2 text-sm text-slate-500">Review all captured UBO information and supporting documents.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowReviewPage(false);
                        setShowUBOOwnershipPage(true);
                      }}
                      className="rounded-[13px] border border-[#662E91] bg-white px-4 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="mt-4 space-y-4">
                    <div className="rounded-[13px] border border-[#E5E7EB] bg-white p-4">
                      <p className="text-sm font-semibold text-slate-900 mb-3">{isMemberBasedBusiness ? 'Number of Members' : 'Number of Directors'}: {uboNumberOfDirectors || 'Not set'}</p>
                    </div>
                    {uboOwners.map((owner, index) => (
                      <div key={owner.id} className="rounded-[13px] border border-[#E5E7EB] bg-white p-4">
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-sm font-semibold text-slate-900">{owner.name || `Stakeholder ${index + 1}`}</p>
                          <span className="inline-block rounded-full bg-[#F6EEFF] px-3 py-1 text-xs font-semibold text-[#662E91]">
                            {owner.stakeholderType || 'Not set'}
                          </span>
                        </div>
                        <div className="space-y-2 border-t border-slate-200 pt-3">
                          <div className="grid gap-2 sm:grid-cols-2">
                            <p className="text-sm text-slate-700"><span className="font-semibold text-slate-900">Type:</span> {owner.stakeholderType || 'Not set'}</p>
                            <p className="text-sm text-slate-700"><span className="font-semibold text-slate-900">Ownership:</span> {owner.ownershipPercentage ? `${owner.ownershipPercentage}%` : 'N/A'}</p>
                          </div>
                          {owner.stakeholderType === 'Company' && (
                            <p className="text-sm text-slate-700"><span className="font-semibold text-slate-900">Company Registration:</span> {owner.companyRegistrationNumber || 'Not provided'}</p>
                          )}
                          <p className="text-sm text-slate-700"><span className="font-semibold text-slate-900">Documents:</span> {owner.documents.length} file(s) uploaded</p>
                          {owner.documents.length > 0 && (
                            <div className="mt-2 pl-4">
                              <ul className="list-disc space-y-1">
                                {owner.documents.map((doc, docIndex) => (
                                  <li key={docIndex} className="text-xs text-slate-600">{doc.name || `Document ${docIndex + 1}`}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[13px] border border-[#EAE5FF] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">Account & Identity Setup</h2>
                      <p className="mt-2 text-sm text-slate-500">Review the primary stakeholder and identity details.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowReviewPage(false);
                        setShowUBOOwnershipPage(true);
                      }}
                      className="rounded-[13px] border border-[#662E91] bg-white px-4 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm text-slate-700">First name: {directorFirstName || uboOwners[0]?.name?.split(' ')[0] || 'Not provided'}</p>
                    <p className="text-sm text-slate-700">Surname: {directorSurname || uboOwners[0]?.name?.split(' ').slice(-1)[0] || 'Not provided'}</p>
                    <p className="text-sm text-slate-700">Ownership: {uboOwners[0]?.ownershipPercentage || 'Not provided'}</p>
                    <p className="text-sm text-slate-700">Role: {uboOwners[0]?.stakeholderType || 'Not provided'}</p>
                  </div>
                </div>

                <div className="rounded-[13px] border border-[#EAE5FF] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">Business Information</h2>
                      <p className="mt-2 text-sm text-slate-500">Check your business registration details before proceeding.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowReviewPage(false);
                        setShowBusinessDetailsPage(true);
                      }}
                      className="rounded-[13px] border border-[#662E91] bg-white px-4 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm text-slate-700">Business name: {businessName || 'Not provided'}</p>
                    <p className="text-sm text-slate-700">CIPC number: {businessRegistrationNumber || 'Not provided'}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowReviewPage(false);
                    setShowUBOAgreementPage(true);
                  }}
                  className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowReviewPage(false);
                    clearAllPageFlags();
                    setShowTermsPage(true);
                  }}
                  disabled={!canContinue}
                  className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                >
                  Next
                </button>
              </div>
              { !canContinue && renderMissingFields([
                uboOwners.length === 0 && 'At least one UBO owner',
                ...uboOwners.map((owner, idx) => {
                  const incomplete = !(owner.stakeholderType.trim() !== '' && owner.ownershipPercentage.trim() !== '' && owner.documents.length > 0 && (owner.stakeholderType !== 'Company' || (owner.name || '').toString().trim() !== '' && (owner.companyRegistrationNumber || '').toString().trim() !== ''));
                  return incomplete ? `Owner ${idx + 1}: details incomplete` : '';
                }).filter(Boolean),
              ].filter(Boolean)) }
              {renderSaveForLater()}
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt="Review panel background"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-5">
            <div className="w-full max-w-[28rem] p-5">
              <h2 className="text-2xl font-semibold text-white">Review</h2>
              <p className="mt-3 text-sm text-slate-200">Make sure all required stakeholder and business details are correct before continuing.</p>
              <div className="mt-8 space-y-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                <div className="flex items-start gap-4 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                      <ThumbsUp className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Ready for review</p>
                      <p className="mt-1 text-sm text-slate-200">Confirm each stakeholder's documents and details.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setShowReviewPage(false); setShowUBOOwnershipPage(true); }}
                    className="rounded-[10px] border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-white/90"
                  >
                    Edit UBO
                  </button>
                </div>

                <div className="flex items-start gap-4 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Document check</p>
                      <p className="mt-1 text-sm text-slate-200">Each stakeholder should have their documents uploaded.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setShowReviewPage(false); setShowBusinessComplianceDocumentsPage(true); }}
                    className="rounded-[10px] border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-white/90"
                  >
                    Edit Docs
                  </button>
                </div>

                <div className="flex items-start gap-4 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Compliance ready</p>
                      <p className="mt-1 text-sm text-slate-200">This review helps prevent delays by checking everything once more.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setShowReviewPage(false); setShowBusinessDetailsPage(true); }}
                    className="rounded-[10px] border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-white/90"
                  >
                    Edit Business
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showAuthorisedSignatoryPage) {
    const isSAIDSignatory = signatoryPrefilledFromID || (signatoryIdNumber.trim() !== '' && /^\d{13}$/.test(signatoryIdNumber.trim()));
    const signatoryNumberValid = signatoryContactNumber.trim() !== '';
    const signatoryEmailValid = isValidEmail(signatoryEmail);
    const currentSignatoryValid = signatoryFirstName.trim() !== '' && signatorySurname.trim() !== '' && signatoryIdNumber.trim() !== '' && signatoryNumberValid && signatoryEmailValid && signatoryCity.trim() !== '' && signatoryProvince.trim() !== '' && signatoryPosition.trim() !== '' && (isSAIDSignatory 
      ? signatoryTitle.trim() !== '' && signatoryGender.trim() !== ''
      : signatoryTaxResidentIn.trim() !== '');
    const canAddSignatory = currentSignatoryValid;
    const canContinue = signatoryList.length > 0 || canAddSignatory;

    const clearCurrentSignatoryForm = () => {
      setSignatoryFirstName('');
      setSignatorySurname('');
      setSignatoryIdNumber('');
      setSignatoryContactNumber('');
      setSignatoryAlternateContactNumber('');
      setSignatoryEmail('');
      setSignatoryAddressType('House');
      setSignatoryStreetNumber('');
      setSignatoryStreetName('');
      setSignatoryCity('');
      setSignatoryProvince('');
      setSignatoryPosition('');
      setSignatoryDateOfBirth('');
      setSignatoryPrefilledFromID(false);
      setSignatoryTitle('');
      setSignatoryGender('');
      setSignatoryTaxResidentIn('');
    };

    const addSignatory = () => {
      if (!canAddSignatory) return;
      setSignatoryList((prev) => [
        ...prev,
        {
          id: Date.now(),
          fullName: [signatoryFirstName, signatorySurname].filter(Boolean).join(' '),
          idNumber: signatoryIdNumber,
          contactNumber: signatoryContactNumber,
          alternateContactNumber: signatoryAlternateContactNumber,
          email: signatoryEmail,
          address: signatoryResidentialAddress,
          position: signatoryPosition,
        },
      ]);
      clearCurrentSignatoryForm();
    };

    const removeSignatory = (id: number) => {
      setSignatoryList((prev) => prev.filter((signatory) => signatory.id !== id));
    };

    const addSignatoryButtonText = signatoryList.length > 0 ? 'Add another signatory' : 'Add signatory';

    return (
      <div className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Authorised Signatory</h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">Provide the authorised signatory details for this business account.</p>
              </div>

              <div className="mt-10 space-y-6" onBlur={handleFormBlurCapture}>
                {isSAIDSignatory && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="signatoryTitle" className="mb-3 block text-sm font-medium text-slate-700">
                        Title <span className="text-[#C2410C]">*</span>
                      </label>
                      <select
                        id="signatoryTitle"
                        value={signatoryTitle}
                        onChange={(event) => setSignatoryTitle(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      >
                        <option value="">Select Title</option>
                        <option value="Mr">Mr</option>
                        <option value="Ms">Ms</option>
                        <option value="Mrs">Mrs</option>
                        <option value="Dr">Dr</option>
                        <option value="Prof">Prof</option>
                        <option value="Other">Other</option>
                      </select>
                      {fieldErrors['signatoryTitle'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryTitle']}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="signatoryGender" className="mb-3 block text-sm font-medium text-slate-700">
                        Gender <span className="text-[#C2410C]">*</span>
                      </label>
                      <select
                        id="signatoryGender"
                        value={signatoryGender}
                        onChange={(event) => setSignatoryGender(event.target.value)}
                        required
                        className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                      {fieldErrors['signatoryGender'] && (
                        <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryGender']}</p>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="signatoryFirstName" className="mb-3 block text-sm font-medium text-slate-700">
                      First Name <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="signatoryFirstName"
                      type="text"
                      value={signatoryFirstName}
                      onChange={(event) => setSignatoryFirstName(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter first name"
                    />
                    {fieldErrors['signatoryFirstName'] && (
                      <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryFirstName']}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="signatorySurname" className="mb-3 block text-sm font-medium text-slate-700">
                      Surname <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="signatorySurname"
                      type="text"
                      value={signatorySurname}
                      onChange={(event) => setSignatorySurname(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter surname"
                    />
                    {fieldErrors['signatorySurname'] && (
                      <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatorySurname']}</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="signatoryIdNumber" className="block text-sm font-medium text-slate-700">
                      I.D/Passport Number <span className="text-[#C2410C]">*</span>
                    </label>
                    {renderTooltip('Enter the ID or passport number as shown on the document')}
                  </div>
                  <input
                    id="signatoryIdNumber"
                    type="text"
                    value={signatoryIdNumber}
                    onChange={(event) => setSignatoryIdNumber(event.target.value)}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter ID or passport number"
                  />
                  {fieldErrors['signatoryIdNumber'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryIdNumber']}</p>
                  )}
                  {signatoryPrefilledFromID && (
                    <p className="mt-2 text-xs text-slate-500">Prefilled from South African ID</p>
                  )}
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="signatoryDateOfBirth" className="block text-sm font-medium text-slate-700">
                      Date of Birth <span className="text-[#C2410C]">*</span>
                    </label>
                    {renderTooltip('Provide the signatory date of birth as shown on the ID document')}
                  </div>
                  <input
                    id="signatoryDateOfBirth"
                    type="date"
                    value={signatoryDateOfBirth}
                    onChange={(event) => { setSignatoryDateOfBirth(event.target.value); setSignatoryPrefilledFromID(false); }}
                    required
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                  />
                  {signatoryPrefilledFromID && (
                    <p className="mt-2 text-xs text-slate-500">Prefilled from South African ID</p>
                  )}
                  {fieldErrors['signatoryDateOfBirth'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryDateOfBirth']}</p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <label htmlFor="signatoryContactNumber" className="block text-sm font-medium text-slate-700">
                        Contact Number <span className="text-[#C2410C]">*</span>
                      </label>
                      {renderTooltip('Provide a phone number to contact the signatory')}
                    </div>
                    <input
                      id="signatoryContactNumber"
                      type="tel"
                      value={signatoryContactNumber}
                      onChange={(event) => setSignatoryContactNumber(cleanNumericInput(event.target.value))}
                      required
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter contact number"
                    />
                    {fieldErrors['signatoryContactNumber'] && (
                      <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryContactNumber']}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="signatoryAlternateContactNumber" className="mb-3 block text-sm font-medium text-slate-700">
                      Alternate Contact Number
                    </label>
                    <input
                      id="signatoryAlternateContactNumber"
                      type="tel"
                      value={signatoryAlternateContactNumber}
                      onChange={(event) => setSignatoryAlternateContactNumber(cleanNumericInput(event.target.value))}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter alternate contact number"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <label htmlFor="signatoryEmail" className="block text-sm font-medium text-slate-700">
                      Email Address <span className="text-[#C2410C]">*</span>
                    </label>
                    {renderTooltip('We will use this email for signatory communications and verification')}
                  </div>
                  <input
                    id="signatoryEmail"
                    type="email"
                    value={signatoryEmail}
                    onChange={(event) => setSignatoryEmail(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter email address"
                  />
                  {!isValidEmail(signatoryEmail) && signatoryEmail.trim() !== '' && (
                    <p className="mt-2 text-sm text-rose-600">{INVALID_EMAIL_MESSAGE}</p>
                  )}
                  {fieldErrors['signatoryEmail'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryEmail']}</p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="signatoryAddressType" className="mb-3 block text-sm font-medium text-slate-700">
                      Address Type <span className="text-[#C2410C]">*</span>
                    </label>
                    <select
                      id="signatoryAddressType"
                      value={signatoryAddressType}
                      onChange={(event) => setSignatoryAddressType(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    >
                      {signatoryAddressTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    {fieldErrors['signatoryAddressType'] && (
                      <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryAddressType']}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="signatoryStreetNumber" className="mb-3 block text-sm font-medium text-slate-700">
                      Street / House Number
                    </label>
                    <input
                      id="signatoryStreetNumber"
                      type="text"
                      value={signatoryStreetNumber}
                      onChange={(event) => setSignatoryStreetNumber(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="e.g. 42"
                    />
                  </div>
                  <div>
                    <label htmlFor="signatoryStreetName" className="mb-3 block text-sm font-medium text-slate-700">
                      Street Name
                    </label>
                    <input
                      id="signatoryStreetName"
                      type="text"
                      value={signatoryStreetName}
                      onChange={(event) => setSignatoryStreetName(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter street name"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="signatoryCity" className="mb-3 block text-sm font-medium text-slate-700">
                      City <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="signatoryCity"
                      type="text"
                      value={signatoryCity}
                      onChange={(event) => setSignatoryCity(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Enter city"
                    />
                    {fieldErrors['signatoryCity'] && (
                      <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryCity']}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="signatoryProvince" className="mb-3 block text-sm font-medium text-slate-700">
                      Province <span className="text-[#C2410C]">*</span>
                    </label>
                    <select
                      id="signatoryProvince"
                      value={signatoryProvince}
                      onChange={(event) => setSignatoryProvince(event.target.value)}
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    >
                      <option value="" disabled>Select province</option>
                      {southAfricanProvinces.map((province) => (
                        <option key={province} value={province}>{province}</option>
                      ))}
                    </select>
                    {fieldErrors['signatoryProvince'] && (
                      <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryProvince']}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="signatoryPosition" className="mb-3 block text-sm font-medium text-slate-700">
                    Position in the Organisation <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    id="signatoryPosition"
                    type="text"
                    value={signatoryPosition}
                    onChange={(event) => setSignatoryPosition(event.target.value)}
                    className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                    placeholder="Enter position in organisation"
                  />
                  {fieldErrors['signatoryPosition'] && (
                    <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryPosition']}</p>
                  )}
                </div>


                {!isSAIDSignatory && (
                  <div>
                    <label htmlFor="signatoryTaxResidentIn" className="mb-3 block text-sm font-medium text-slate-700">
                      I am a Tax Resident in <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="signatoryTaxResidentIn"
                      type="text"
                      list="signatory-country-options"
                      value={signatoryTaxResidentIn}
                      onChange={(event) => setSignatoryTaxResidentIn(event.target.value)}
                      required
                      className="w-full rounded-[13px] border border-[#E5E7EB] bg-white px-4 py-4 text-slate-900 outline-none transition focus:border-[#6D28D9] focus:ring-2 focus:ring-[#E9D5FF]"
                      placeholder="Search and select a country"
                    />
                    {fieldErrors['signatoryTaxResidentIn'] && (
                      <p className="mt-2 text-sm text-rose-600">{fieldErrors['signatoryTaxResidentIn']}</p>
                    )}
                    <datalist id="signatory-country-options">
                      {countries.map((country) => (
                        <option key={country} value={country} />
                      ))}
                    </datalist>
                  </div>
                )}

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAuthorisedSignatoryPage(false);
                      setShowUBOAgreementPage(true);
                      setShowUBOOwnershipPage(false);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={addSignatory}
                    disabled={!canAddSignatory}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canAddSignatory ? 'bg-white border border-[#662E91] text-[#662E91] hover:bg-[#F6EEFF]' : 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'}`}
                  >
                    {signatoryList.length > 0 ? 'Add another signatory' : 'Add signatory'}
                  </button>
                </div>

                {signatoryList.length > 0 && (
                  <>
                    <div className="mt-8 rounded-[13px] border border-slate-200 bg-slate-50 p-5">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                          <h2 className="text-lg font-semibold text-slate-900">Added signatories</h2>
                          <p className="text-sm text-slate-500">Review and remove entries before continuing.</p>
                        </div>
                        <span className="rounded-full bg-[#E9D5FF] px-3 py-1 text-sm font-semibold text-[#6D28D9]">{signatoryList.length}</span>
                      </div>
                      <div className="space-y-4">
                        {signatoryList.map((signatory) => (
                          <div key={signatory.id} className="rounded-[13px] border border-slate-200 bg-white p-4">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div>
                                <p className="text-sm font-semibold text-slate-900">{signatory.fullName}</p>
                                <p className="text-sm text-slate-600">{signatory.position || 'Position not set'}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeSignatory(signatory.id)}
                                className="rounded-[13px] border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
                              >
                                Remove
                              </button>
                            </div>
                            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                              <p className="text-sm text-slate-600"><span className="font-medium text-slate-800">I.D/Passport:</span> {signatory.idNumber}</p>
                              <p className="text-sm text-slate-600"><span className="font-medium text-slate-800">Email:</span> {signatory.email}</p>
                              <p className="text-sm text-slate-600"><span className="font-medium text-slate-800">Phone:</span> {signatory.contactNumber}</p>
                              <p className="text-sm text-slate-600"><span className="font-medium text-slate-800">Address:</span> {signatory.address || 'Not provided'}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={addSignatory}
                        disabled={!canAddSignatory}
                        className={`rounded-[13px] px-5 py-3 text-sm font-semibold transition ${canAddSignatory ? 'bg-white border border-[#662E91] text-[#662E91] hover:bg-[#F6EEFF]' : 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'}`}
                      >
                        Add another signatory
                      </button>
                    </div>
                  </>
                )}

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      if (canAddSignatory) addSignatory();
                      setShowAuthorisedSignatoryPage(false);
                      setShowSignatoryComplianceDocumentsPage(true);
                      setShowBusinessPage(false);
                      setShowBusinessComplianceDocumentsPage(false);
                      setShowBusinessContactDetailsPage(false);
                      setShowBusinessDetailsPage(false);
                      setShowDirectorsDetailsPage(false);
                      setShowLoginDetailsPage(false);
                      setShowOTPPage(false);
                      setShowContactDetailsPage(false);
                      setShowBiometricsPage(false);
                      setShowVisaWorkPermitPage(false);
                      setShowPassportDetailsPage(false);
                      setShowSouthAfricanIDPage(false);
                      setShowOwnerIdentificationPage(false);
                      setShowCloseCorporationCreatePage(false);
                      setShowUBOOwnershipPage(false);
                      setShowUBOAgreementPage(false);
                    }}
                    disabled={!canContinue}
                    className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${canContinue ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                  >
                    Next
                  </button>
                </div>
                { !canContinue && renderMissingFields([
                  signatoryList.length === 0 && 'At least one signatory must be added',
                ].filter(Boolean)) }
                {renderSaveForLater()}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt={selectedBusinessAltText}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Ready to finish</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Complete signatory details</p>
                    <p className="mt-1 text-sm text-slate-200">This ensures the authorised person is verified correctly.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Official contact</p>
                    <p className="mt-1 text-sm text-slate-200">Use official contact details for the signatory on file.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Secure approval</p>
                    <p className="mt-1 text-sm text-slate-200">The signatory information is used only for account verification.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showSuccessPage) {
    return (
      <PageTransition className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-20 sm:px-10 lg:px-14">
          <motion.div
            className="w-full max-w-xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {renderProgressTracker()}
            <img src={logoSvg} alt="eNL Mutual Bank" className="h-10 mx-auto mb-8" />
            <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-green-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="rgba(0,0,0,0)" />
              </svg>
            </div>
            <h1 className="text-4xl font-semibold text-[#662E91]">Thank You!</h1>
            <p className="mt-3 text-sm text-slate-500">Your application has been submitted for approval.</p>

            <div className="mt-8 mx-auto w-full max-w-md rounded-md border border-slate-200 bg-white p-6 text-sm text-slate-700">
              <p>Your application is under review. This process may take up to 48 hours. You will receive an SMS when this process has been finalised.</p>
            </div>

            <div className="mt-8 mx-auto w-full max-w-md rounded-[8px] bg-[#8A5AA6] p-6 text-left text-white">
              <h3 className="font-semibold">What Happens Next?</h3>
              <ol className="mt-3 list-inside list-decimal text-sm">
                <li className="mt-2">Application Review — Our team will review your application and verify your documents</li>
                <li className="mt-2">Approval Notification — We will notify you once your application is approved</li>
                <li className="mt-2">Start Banking — Once approved, you can start using your account immediately</li>
              </ol>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => { window.location.href = '/'; }}
                className="rounded-[10px] bg-[#662E91] px-6 py-3 text-sm font-semibold text-white"
              >
                Return to Homepage
              </button>
            </div>
          </motion.div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={selectedBusinessBackground} alt="Success background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/75" />
        </div>
      </PageTransition>
    );
  }

  if (showTermsPage) {
    return (
      <PageTransition className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-3xl">
          {renderProgressTracker()}
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#EAE5FF] bg-white p-10 shadow-[0_32px_64px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>

              <div className="mt-10">
                <div className="flex items-center gap-2">
                  <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Terms & Conditions</h1>
                  {renderTooltip('Read these terms carefully; accepting will proceed with account creation')}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-500">Please review the terms and conditions below before accepting.</p>
              </div>

              <div className="mt-6 h-64 overflow-y-auto rounded-md border border-slate-200 bg-white p-6 text-sm text-slate-700">
                <p className="mb-3 text-xs text-slate-500">Last Revised: June 1, 2026</p>
                <p className="mb-3">These terms set out your responsibilities for providing accurate Ultimate Beneficial Ownership information as part of your account onboarding.</p>
                <h3 className="font-semibold mt-4">1. Accuracy of UBO Information</h3>
                <p className="mb-3">You must provide full, accurate, and up-to-date details for all beneficial owners, directors, shareholders, and controlling parties.</p>
                <h3 className="font-semibold mt-4">2. Ongoing Disclosure</h3>
                <p className="mb-3">You agree to notify us promptly of any changes to ownership, control, or shareholder structure.</p>
                <h3 className="font-semibold mt-4">3. Verification and Compliance</h3>
                <p className="mb-3">We may verify the information with regulators, third parties, public records, and identity verification services to satisfy anti-money laundering and compliance requirements.</p>
                <h3 className="font-semibold mt-4">4. Consequences of Inaccurate Information</h3>
                <p className="mb-3">False, misleading, or incomplete information may result in delays, rejection of your application, account suspension, or reporting to relevant authorities.</p>
                <h3 className="font-semibold mt-4">5. Privacy</h3>
                <p className="mb-3">We process your data in accordance with our privacy policy and applicable laws for regulatory compliance and account onboarding.</p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <input id="termsAccept" type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="h-4 w-4" />
                <label htmlFor="termsAccept" className="text-sm text-slate-700">I confirm that I have read and accept the terms and conditions also I do accept eNL privacy and data sharing policy.</label>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowTermsPage(false);
                    if (onboardingFlowType === 'business') {
                      if (isSoleProprietorFlow) {
                        setShowBusinessComplianceDocumentsPage(true);
                      } else {
                        setShowReviewPage(true);
                      }
                    } else {
                      setShowPersonalWelcomePage(true);
                    }
                  }}
                  className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Decline
                </button>
                <button
                  type="button"
                    onClick={() => {
                      if (!termsAccepted) return;
                      setShowTermsPage(false);
                      clearAllPageFlags();
                      setShowSuccessPage(true);
                    }}
                  disabled={!termsAccepted}
                  className={`w-full rounded-[13px] px-6 py-4 text-sm font-semibold transition ${termsAccepted ? 'bg-[#662E91] text-white hover:bg-[#7d3aaa]' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                >
                  Accept
                </button>
              </div>
              {renderSaveForLater()}
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedBusinessBackground}
            alt="Terms background"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-5">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <h2 className="text-2xl font-semibold text-white">Terms & Conditions</h2>
              <p className="mt-3 text-sm text-slate-200">Please review the agreement and accept to continue with onboarding.</p>
              <div className="mt-8 space-y-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                <div className="flex items-start gap-4 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                      <ThumbsUp className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Clear Agreement</p>
                      <p className="mt-1 text-sm text-slate-200">Easy-to-read terms so you know what you're agreeing to.</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Documented Policies</p>
                      <p className="mt-1 text-sm text-slate-200">Policies and privacy details are available for reference.</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Secure & Compliant</p>
                      <p className="mt-1 text-sm text-slate-200">Our processes are designed to keep your data safe.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (showBusinessAccountSelectionPage) {
    return (
      <section className="relative min-h-screen overflow-hidden bg-[#662E91] text-white">
        <img
          src={backgroundCrest}
          alt="Background crest"
          className="pointer-events-none absolute inset-0 m-auto h-full w-full object-contain opacity-20"
        />
        <img
          src={heroDressImage}
          alt="Hero accent"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-[70vw] object-contain object-right opacity-95"
        />

        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-10 lg:px-8">
          <button
            type="button"
            onClick={() => {
              setShowBusinessAccountSelectionPage(false);
              setCurrentSlide(0);
            }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </button>

          <div className="space-y-6 text-center">
            <p className="text-xs uppercase tracking-[0.32em] text-slate-300">Business accounts</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Choose your business account
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
              Select the right product for your business and continue with the onboarding flow.
            </p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {businessAccountSelectionCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setShowBusinessAccountSelectionPage(false);
                  setSelectedSoleAccount(card.id as 'pusha' | 'owner');
                  if (card.id === 'owner') {
                    setOnboardingFlowType('business');
                    setSelectedBusinessType(null);
                    setShowBusinessPage(true);
                  } else {
                    setOnboardingFlowType('business');
                    setSelectedBusinessType('sole-proprietor');
                    setShowOwnerSetup(true);
                  }
                }}
                className="group overflow-hidden rounded-[13px] border border-white/10 bg-white/10 text-left shadow-2xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#B698C5] hover:bg-white/20"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-950">
                  <img src={card.image} alt={card.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-300">Business account</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">{card.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{card.description}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (showBusinessPage) {
    return (
      <PageTransition className="relative min-h-screen overflow-hidden bg-[#662E91] text-white">
        <img
          src={backgroundCrest}
          alt="Background crest"
          className="pointer-events-none absolute inset-0 m-auto h-full w-full object-contain opacity-20"
        />
        <img
          src={heroDressImage}
          alt="Hero accent"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-[70vw] object-contain object-right opacity-95"
        />

        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-10 lg:px-8">
          <button
            type="button"
            onClick={() => {
              setShowBusinessPage(false);
              setCurrentSlide(0);
            }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </button>

          <div className="space-y-6 text-center">
            <p className="text-xs uppercase tracking-[0.32em] text-slate-300">Business accounts</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Welcome to eNL Business Accounts
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
              Choose the business structure that fits your company and explore the right account for it.
            </p>
          </div>

          <div className="mt-16 relative">
              <div className="overflow-hidden rounded-[13px] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/20">
                <div ref={businessCardsRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 scrollbar-hidden">
                {filteredBusinessCards.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => {
                      if (card.id === 'sole-proprietor') {
                        setSelectedBusinessType('sole-proprietor');
                        setSoleProprietorView(true);
                        setShowBusinessPage(false);
                      } else if (card.id === 'close-corporation') {
                        setSelectedBusinessType('close-corporation');
                        setShowCloseCorporationCreatePage(true);
                        setShowBusinessPage(false);
                      } else if (card.id === 'private-company') {
                        setSelectedBusinessType('private-company');
                        setShowCloseCorporationCreatePage(true);
                        setShowBusinessPage(false);
                      } else if (card.id === 'ngo') {
                        setSelectedBusinessType('ngo');
                        setShowBusinessPage(false);
                        setShowOwnerIdentificationPage(true);
                        setSelectedIdentificationType(null);
                      } else if (card.id === 'npo') {
                        setSelectedBusinessType('npo');
                        setShowCloseCorporationCreatePage(true);
                        setShowBusinessPage(false);
                      }
                    }}
                    className="min-w-[18rem] snap-start rounded-[13px] border border-white/10 bg-slate-950/80 p-4 shadow-xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#B698C5] hover:shadow-2xl hover:shadow-[#B698C5]/30 cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-[13px] bg-slate-950">
                      <img src={card.image} alt={card.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.32em] text-slate-300">Business type</p>
                        <h2 className="text-xl font-semibold text-white">{card.title}</h2>
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20">
                        <span className="text-2xl font-semibold">+</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={businessPrevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 rounded-full bg-[#4f2a78]/90 p-3 text-white shadow-lg shadow-black/30 transition hover:bg-[#6d43b3]/90 z-20 pointer-events-auto focus:outline-none"
              aria-label="Previous business card"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={businessNextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 rounded-full bg-[#4f2a78]/90 p-3 text-white shadow-lg shadow-black/30 transition hover:bg-[#6d43b3]/90 z-20 pointer-events-auto focus:outline-none"
              aria-label="Next business card"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (showOwnerSetup) {
    return (
      <PageTransition className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white/90 px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Account Setup</h1>
                <p className="mt-4 max-w-2xl text-sm text-[#8B8B8B]">
                  Does your business meet the following criteria?
                </p>

                <div className="mt-8 space-y-5">
                  {[
                    'It is owned and managed by a single individual?',
                    'You make all business decisions independently?',
                    'You accept all risks and liabilities associated with your business?',
                    'Your business is not registered with the CIPC (Companies and Intellectual Property Commission).',
                  ].map((item, index) => (
                    <div key={item} className="flex items-start gap-4">
                      <div className="flex-shrink-0 aspect-square h-10 w-10 flex items-center justify-center rounded-full border border-[#A78BFA] bg-[#F5F3FF] text-sm font-semibold text-[#6D28D9] leading-none">
                        {index + 1}
                      </div>
                      <p className="text-sm leading-6 text-slate-600">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setShowOwnerSetup(false);
                      setShowOwnerIdentificationPage(true);
                    }}
                    className="w-full rounded-[13px] border border-[#662E91] bg-white px-6 py-4 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowOwnerSetup(false);
                      setShowBusinessAccountSelectionPage(true);
                    }}
                    className="w-full rounded-[13px] bg-[#662E91] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#7d3aaa]"
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img
            src={selectedSoleAccount === 'pusha' ? pushaImage : soleProprietorImage}
            alt={selectedSoleAccount === 'pusha' ? 'Pusha Account background' : 'Sole Proprietor background'}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={backgroundCrestOne}
            alt="Crest accent"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <div className="flex items-center justify-start gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Banking You for a Purpose</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Get Paid, No Delays</p>
                    <p className="mt-1 text-sm text-slate-200">Access your money instantly when it matters most.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">All-in-One Banking</p>
                    <p className="mt-1 text-sm text-slate-200">Everything you need, all in one place.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Stay in Control</p>
                    <p className="mt-1 text-sm text-slate-200">Track, manage, and understand your finances with ease.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/15 text-white">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Know Your Flow</p>
                    <p className="mt-1 text-sm text-slate-200">Know exactly where your money goes.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (showPersonalWelcomePage) {
    return (
      <div className="relative flex min-h-screen flex-col bg-white lg:flex-row">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-0 rounded-[13px] bg-[#F6F0FF] opacity-60" />
            <div className="relative rounded-[13px] border border-[#F0E9FF] bg-white p-10 sm:p-12 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
                <button
                  type="button"
                  onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
                  className="rounded-[13px] border border-[#662E91] bg-white px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                >
                  Login
                </button>
              </div>
              {renderProgressTracker()}

              <div className="mt-10">                
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">Welcome</h1>
                <p className="mt-4 max-w-2xl text-sm text-slate-500">Please select the type of account you would like to open.</p>
              </div>

              <div className="mt-10 space-y-6">
                <div className="rounded-[13px] border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => { setOnboardingFlowType('personal'); setPersonalAccountType('becha'); setShowPersonalIdentificationPage(true); setShowPersonalWelcomePage(false); }}
                    className={`w-full rounded-t-[13px] px-6 py-6 text-left transition-all duration-300 ${personalAccountType === 'becha' ? 'bg-violet-50 border-b border-[#E5E7EB]' : 'bg-white hover:bg-[#FAF5FF]'}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xl font-semibold text-slate-950">Becha Account</p>
                        <p className="mt-3 text-sm leading-6 text-slate-500">Your everyday hustle wallet</p>
                      </div>
                      <span className={`mt-1 h-6 w-6 rounded-full border-2 ${personalAccountType === 'becha' ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-transparent'}`} />
                    </div>
                  </button>
                  <div className="flex items-center justify-between gap-3 rounded-b-[13px] border-t border-[#E5E7EB] bg-slate-50 px-6 py-4">
                    <span className="text-sm text-slate-500">Learn more about Becha</span>
                    <button
                      type="button"
                      onClick={() => { setPersonalAccountType('becha'); setShowBechaLearnMore(true); }}
                      className="rounded-[13px] border border-[#662E91] bg-white px-4 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                    >
                      Learn more
                    </button>
                  </div>
                </div>

                <div className="rounded-[13px] border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => { setOnboardingFlowType('personal'); setPersonalAccountType('nala'); setShowPersonalIdentificationPage(true); setShowPersonalWelcomePage(false); }}
                    className={`w-full rounded-t-[13px] px-6 py-6 text-left transition-all duration-300 ${personalAccountType === 'nala' ? 'bg-violet-50 border-b border-[#E5E7EB]' : 'bg-white hover:bg-[#FAF5FF]'}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xl font-semibold text-slate-950">Nala Account</p>
                        <p className="mt-3 text-sm leading-6 text-slate-500">Perfect for everyday banking needs with easy access and no hidden fees.</p>
                      </div>
                      <span className={`mt-1 h-6 w-6 rounded-full border-2 ${personalAccountType === 'nala' ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-transparent'}`} />
                    </div>
                  </button>
                  <div className="flex items-center justify-between gap-3 rounded-b-[13px] border-t border-[#E5E7EB] bg-slate-50 px-6 py-4">
                    <span className="text-sm text-slate-500">Learn more about Nala</span>
                    <button
                      type="button"
                      onClick={() => { setPersonalAccountType('nala'); setShowNalaLearnMore(true); }}
                      className="rounded-[13px] border border-[#662E91] bg-white px-4 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
                    >
                      Learn more
                    </button>
                  </div>
                </div>

                <div className="mt-10">
                  <button
                    type="button"
                    onClick={() => {
                      setOnboardingFlowType('personal');
                      setShowPersonalWelcomePage(false);
                      setShowPersonalIdentificationPage(true);
                    }}
                    className="mt-2 w-full rounded-[13px] bg-[#662E91] px-6 py-4 text-base font-semibold text-white shadow-[0_16px_30px_rgba(102,46,145,0.16)] transition duration-200 hover:bg-[#7d3aaa]"
                  >
                    Next
                  </button>
                </div>
                {showBechaLearnMore && (
                  <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
                    <div className="w-full max-w-xl rounded-[20px] bg-white p-8 shadow-2xl">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="text-2xl font-semibold text-slate-950">Your everyday hustle wallet</h2>
                          <p className="mt-4 text-sm leading-7 text-slate-700 whitespace-pre-line">
                            Bring your hustle to life with fast, effortless banking.
                            Send, and receive in seconds, no paperwork, no
                            queues, no stress. It's mobile, it's instant and it's 100%
                            yours.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowBechaLearnMore(false)}
                          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                {showNalaLearnMore && (
                  <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
                    <div className="w-full max-w-xl rounded-[20px] bg-white p-8 shadow-2xl">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="text-2xl font-semibold text-slate-950">Live the soft life, securely.</h2>
                          <p className="mt-4 text-sm leading-7 text-slate-700 whitespace-pre-line">
                            Bring freedom, flexibility and financial confidence
                            together in one sleek card. Swipe, tap and save,
                            wherever life takes you. Perfect for professionals,
                            students and smart spenders who want more control
                            and style in their everyday banking. No hidden fees. No
                            stress. Just convenience that keeps up with your goals.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowNalaLearnMore(false)}
                          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
          <img src={rightSideBackground} alt="Right side background" className="absolute inset-0 h-full w-full object-cover" />
          <img src={backgroundCrestOne} alt="Crest accent" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="relative z-10 flex min-h-[62vh] w-full items-center justify-center p-4">
            <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">Banking You for a Purpose</h2>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#662E91] text-white">
      <img
        src={backgroundCrest}
        alt="Background crest"
        className="pointer-events-none absolute inset-0 m-auto h-full w-full object-contain opacity-20"
      />
      <img
        src={heroDressImage}
        alt="Hero accent"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-[70vw] object-contain object-right opacity-95 transform-gpu translate-x-8 sm:translate-x-12 md:translate-x-16 lg:translate-x-24 xl:translate-x-32"
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-10 lg:px-8 xl:px-10 2xl:px-12">
        <div className="flex flex-col items-center gap-10 text-center lg:items-center lg:text-center">
          <img
            src={logoSvg}
            alt="eNL logo"
            className="mx-auto h-14 w-auto brightness-0 invert"
          />

          <div className="space-y-6 max-w-4xl">
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-6xl">
              Build confidence with the app that simplifies your money.
            </h1>
            <p className="mx-auto text-lg leading-8 text-slate-200 sm:text-xl lg:text-2xl xl:text-2xl">
              Send, save, split, and manage both personal and business finances in one modern wallet.
            </p>
          </div>

          <div className="flex flex-col items-center gap-5">
            <button
              type="button"
              onClick={() => { setShowLoginDetailsPage(true); if (onLoginClick) onLoginClick(); }}
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm lg:text-base xl:px-10 xl:py-5 font-semibold text-slate-950 shadow-lg shadow-slate-950/10 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:bg-[#B698C5] hover:text-white"
            >
              Login in to your account
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            {hasSavedProgress && (
              <button
                type="button"
                onClick={() => setShowResumeModal(true)}
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white/15"
              >
                Resume application
              </button>
            )}
            <p className="text-sm text-slate-300">OR OPEN A NEW ACCOUNT BELOW</p>
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className="mt-16 flex flex-col items-center gap-6 sm:hidden">
          <div className="relative mx-auto w-full max-w-xs">
            <div className="overflow-hidden rounded-[13px]">
              <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {cardsData.map((card) => (
                  <div key={card.id} className="w-full flex-shrink-0">
                    <div
                      onClick={() => {
                        if (card.id === 'business') {
                          setOnboardingFlowType('business');
                          setShowBusinessAccountSelectionPage(true);
                          setCurrentSlide(0);
                        } else if (card.id === 'personal') {
                          setOnboardingFlowType('personal');
                          setShowPersonalWelcomePage(true);
                          setPersonalAccountType('becha');
                          setCurrentSlide(0);
                        }
                      }}
                      className="overflow-hidden rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/40 p-3 shadow-2xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#7d3aaa] hover:bg-[#662E91]/50 cursor-pointer text-white"
                    >
                      <div className="aspect-square overflow-hidden rounded-[13px] bg-slate-950">
                        <img src={card.image} alt={card.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="mt-4 space-y-3">
                        <p className="text-xs uppercase tracking-[0.32em] text-white">{card.title}</p>
                        <h2 className="text-xl font-semibold text-white">{card.heading}</h2>
                        <p className="text-sm leading-6 text-white">{card.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 text-white bg-white/10 ring-1 ring-white/20 shadow-lg shadow-black/40 rounded-full transition-colors hover:bg-white/20 hover:ring-white/30 focus:outline-none focus:ring-2 focus:ring-white/40 z-10"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-white bg-white/10 ring-1 ring-white/20 shadow-lg shadow-black/40 rounded-full transition-colors hover:bg-white/20 hover:ring-white/30 focus:outline-none focus:ring-2 focus:ring-white/40 z-10"
              aria-label="Next card"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex gap-2">
            {cardsData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-white w-8' : 'bg-white/40 w-2'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="mt-16 hidden gap-6 sm:grid sm:grid-cols-2 lg:gap-8 xl:gap-10 justify-center items-stretch">
          <div
            onClick={() => {
              setOnboardingFlowType('personal');
              setShowPersonalWelcomePage(true);
              setPersonalAccountType('becha');
            }}
            className="group mx-auto w-full max-w-sm lg:max-w-md xl:max-w-lg h-full flex flex-col overflow-hidden rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/40 p-3 shadow-2xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#7d3aaa] hover:bg-[#662E91]/50 hover:shadow-2xl hover:shadow-[#7d3aaa]/30 cursor-pointer text-white"
          >
              <div className="aspect-square overflow-hidden rounded-[13px] bg-slate-950">
              <img src={personalAccountImage} alt="Personal account" className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 space-y-3 text-left">
              <p className="text-xs uppercase tracking-[0.32em] text-white">Personal account</p>
              <h2 className="text-xl lg:text-2xl font-semibold text-white">A modern wallet for your everyday life.</h2>
              <p className="text-sm lg:text-base leading-6 text-white">
                Keep your personal spending, bills, and savings organized with instant insights.
              </p>
            </div>
          </div>

          <div
            onClick={() => {
              setOnboardingFlowType('business');
              setShowBusinessAccountSelectionPage(true);
              setCurrentSlide(0);
            }}
            className="group mx-auto w-full max-w-sm lg:max-w-md xl:max-w-lg h-full flex flex-col overflow-hidden rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/35 p-3 shadow-2xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#7d3aaa] hover:bg-[#662E91]/45 hover:shadow-2xl hover:shadow-[#7d3aaa]/30 cursor-pointer text-white"
          >
            <div className="aspect-square overflow-hidden rounded-[13px] bg-slate-950">
              <img src={businessAccountImage} alt="Business account" className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 space-y-3 text-left">
              <p className="text-xs uppercase tracking-[0.32em] text-white">Business account</p>
              <h2 className="text-xl lg:text-2xl font-semibold text-white">Manage payments and cash flow in one place.</h2>
              <p className="text-sm lg:text-base leading-6 text-white">
                Track invoices, card spending, and business cash flow with confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
