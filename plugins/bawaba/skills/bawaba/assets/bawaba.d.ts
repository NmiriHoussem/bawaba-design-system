import type * as React from 'react';

export type Lang = 'ar' | 'fr' | 'en';
export interface Bilingual { ar: string; fr: string }

export interface FlagProps { variant?: 'flag' | 'emblem'; size?: number; title?: string; decorative?: boolean }
export declare function Flag(props: FlagProps): React.ReactElement;

export interface OfficialBannerProps { lang?: Lang; compact?: boolean }
export declare function OfficialBanner(props: OfficialBannerProps): React.ReactElement;

export interface NavItem { label: string; href?: string; current?: boolean }
export interface LetterheadProps { ministry: Bilingual; lang?: Lang; nav?: NavItem[]; homeHref?: string; languageHrefs?: Partial<Record<Lang, string>>; showLanguage?: boolean; compact?: boolean }
export declare function Letterhead(props: LetterheadProps): React.ReactElement;

export interface BilingualTitleProps extends Bilingual { level?: 1 | 2 | 3; lang?: Lang }
export declare function BilingualTitle(props: BilingualTitleProps): React.ReactElement;

export interface LanguageSwitchProps { value?: Lang; hrefs?: Partial<Record<Lang, string>>; options?: { code: Lang; label: string }[] }
export declare function LanguageSwitch(props: LanguageSwitchProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'quiet' | 'danger'; block?: boolean; icon?: 'arrow' | 'chevron' | 'external'; href?: string }
export declare function Button(props: ButtonProps): React.ReactElement;

export interface LinkProps { href: string; external?: boolean; newTabLabel?: string; children?: React.ReactNode }
export declare function Link(props: LinkProps): React.ReactElement;

interface FieldBase { number?: string; label: string; hint?: string; error?: string; id?: string; name?: string; defaultValue?: string }
export interface TextFieldProps extends FieldBase { type?: string; autoComplete?: string; inputMode?: 'text' | 'numeric' | 'tel' | 'email'; dir?: 'auto' | 'ltr' | 'rtl'; width?: string }
export declare function TextField(props: TextFieldProps): React.ReactElement;
export type CinFieldProps = FieldBase;
export declare function CinField(props: CinFieldProps): React.ReactElement;

export interface ChoicesProps { number?: string; legend: string; type?: 'radio' | 'checkbox'; options: { value: string; label: string; hint?: string }[]; name?: string; defaultValue?: string | string[] }
export declare function Choices(props: ChoicesProps): React.ReactElement;

export interface NoteProps { tone?: 'info' | 'done' | 'attention' | 'error'; lang?: Lang; label?: string; title?: string; children?: React.ReactNode }
export declare function Note(props: NoteProps): React.ReactElement;

export interface StatusProps { tone?: 'received' | 'pending' | 'accepted' | 'refused' | 'info'; children?: React.ReactNode }
export declare function Status(props: StatusProps): React.ReactElement;

export interface StampProps { tone?: 'accepted' | 'refused' | 'pending' | 'received'; date?: string; ar?: string; fr?: string }
export declare function Stamp(props: StampProps): React.ReactElement;

export interface ServiceItem { title: string; href?: string; description?: string; delay?: string; fee?: string; n?: string }
export interface ServiceRegisterProps { items: ServiceItem[] }
export declare function ServiceRegister(props: ServiceRegisterProps): React.ReactElement;

export interface BreadcrumbProps { items: { label: string; href?: string }[]; label?: string }
export declare function Breadcrumb(props: BreadcrumbProps): React.ReactElement;

export interface StepsProps { steps: string[]; current?: number; lang?: Lang }
export declare function Steps(props: StepsProps): React.ReactElement;

export declare function Frieze(): React.ReactElement;

export interface FooterProps { ministry: Bilingual; lang?: Lang; links?: { label: string; href?: string }[]; legal?: React.ReactNode }
export declare function Footer(props: FooterProps): React.ReactElement;

/* Added in v2.1 */
export interface PartsFieldBase { number?: string; label: string; hint?: string; error?: string; name?: string; id?: string; lang?: Lang; captions?: string[] }
export interface DateFieldProps extends PartsFieldBase { defaultValue?: { day?: string; month?: string; year?: string }; errorPart?: 'day' | 'month' | 'year'; autoComplete?: 'bday' }
export declare function DateField(props: DateFieldProps): React.ReactElement;
export interface PhoneFieldProps { number?: string; label: string; hint?: string; error?: string; name?: string; id?: string; defaultValue?: string; countryCode?: string }
export declare function PhoneField(props: PhoneFieldProps): React.ReactElement;
export interface PostalCodeFieldProps { number?: string; label: string; hint?: string; error?: string; name?: string; id?: string; defaultValue?: string }
export declare function PostalCodeField(props: PostalCodeFieldProps): React.ReactElement;
export interface RibFieldProps extends PartsFieldBase { defaultValue?: string; errorPart?: 'bank' | 'branch' | 'account' | 'key' }
export declare function RibField(props: RibFieldProps): React.ReactElement;
export interface TaxIdFieldProps extends PartsFieldBase { defaultValue?: string; errorPart?: 'number' | 'key' | 'vat' | 'category' | 'establishment' }
export declare function TaxIdField(props: TaxIdFieldProps): React.ReactElement;
export interface OtpFieldProps { number?: string; label: string; hint?: string; error?: string; name?: string; id?: string; lang?: Lang; defaultValue?: string; resendIn?: string; resendHref?: string; resendLabel?: string; onResend?: (e: unknown) => void }
export declare function OtpField(props: OtpFieldProps): React.ReactElement;
export interface SelectProps { number?: string; label: string; hint?: string; error?: string; name?: string; id?: string; lang?: Lang; options: { value: string; label: string }[]; placeholder?: string; defaultValue?: string; disabled?: boolean; autoComplete?: string }
export declare function Select(props: SelectProps): React.ReactElement;
export interface UploadedFile { name: string; size: string; state?: 'uploading' | 'done' | 'error'; progress?: number; actions?: { label: string; href?: string; onClick?: (e: unknown) => void }[] }
export interface FileUploadProps { number?: string; label: string; hint?: string; error?: string; name?: string; id?: string; lang?: Lang; accept?: string; multiple?: boolean; capture?: 'user' | 'environment'; buttonLabel?: string; zoneHint?: string; files?: UploadedFile[]; hideZone?: boolean }
export declare function FileUpload(props: FileUploadProps): React.ReactElement;
export interface ErrorSummaryProps { title: string; intro?: string; errors: { number?: string; text: string; href?: string }[]; autoFocus?: boolean; id?: string }
export declare function ErrorSummary(props: ErrorSummaryProps): React.ReactElement;
export interface PaginationProps { current: number; total: number; href?: (page: number) => string; lang?: Lang; label?: string }
export declare function Pagination(props: PaginationProps): React.ReactElement;
export interface SearchProps { label?: string; placeholder?: string; buttonLabel?: string; name?: string; id?: string; defaultValue?: string; action?: string; onSubmit?: (e: unknown) => void; lang?: Lang; suggestions?: { title: string; meta?: string; href?: string }[] }
export declare function Search(props: SearchProps): React.ReactElement;
export interface TableColumn { key: string; label?: string; srLabel?: string; mono?: boolean; align?: 'start' | 'end' }
export type TableCell = React.ReactNode | { label: string; tone?: StatusProps['tone']; href?: string }
export interface TableProps { columns: TableColumn[]; rows: Record<string, TableCell>[]; caption?: React.ReactNode }
export declare function Table(props: TableProps): React.ReactElement;
export interface AccordionProps { items: { question: React.ReactNode; answer: React.ReactNode; open?: boolean }[]; headingLevel?: 2 | 3 | 4 }
export declare function Accordion(props: AccordionProps): React.ReactElement;
export interface TrackStep { title: React.ReactNode; date?: string; detail?: React.ReactNode; state?: 'done' | 'current' | 'action' | 'todo'; children?: React.ReactNode }
export interface RequestTrackerProps { steps: TrackStep[]; lang?: Lang; label?: string }
export declare function RequestTracker(props: RequestTrackerProps): React.ReactElement;
export interface PaymentSummaryProps { title?: string; lang?: Lang; unit?: string; lines: { label: string; amount: string }[]; total?: { label?: string; amount: string }; methods?: { value: string; label: string; note?: string }[]; methodsLabel?: string; defaultMethod?: string; payLabel?: string; onPay?: (e: unknown) => void; terms?: React.ReactNode; paid?: { text: React.ReactNode; reference?: string; referenceLabel?: string; receiptHref?: string; receiptLabel?: string } }
export declare function PaymentSummary(props: PaymentSummaryProps): React.ReactElement;
export interface MobileIdSignInProps { step?: 'start' | 'waiting' | 'signed'; lang?: Lang; title?: string; intro?: string; phoneLabel?: string; error?: string; code?: string; timer?: string; name?: string; who?: React.ReactNode; continueLabel?: string; onContinue?: (e: unknown) => void; alternativeHref?: string; alternativeLabel?: string; resendHref?: string; resendLabel?: string; onResend?: (e: unknown) => void }
export declare function MobileIdSignIn(props: MobileIdSignInProps): React.ReactElement;

declare global { interface Window { Bawaba: { Flag: typeof Flag; OfficialBanner: typeof OfficialBanner; Letterhead: typeof Letterhead; BilingualTitle: typeof BilingualTitle; LanguageSwitch: typeof LanguageSwitch; Button: typeof Button; Link: typeof Link; TextField: typeof TextField; CinField: typeof CinField; Choices: typeof Choices; Note: typeof Note; Status: typeof Status; Stamp: typeof Stamp; ServiceRegister: typeof ServiceRegister; Breadcrumb: typeof Breadcrumb; Steps: typeof Steps; Frieze: typeof Frieze; Footer: typeof Footer; DateField: typeof DateField; PhoneField: typeof PhoneField; PostalCodeField: typeof PostalCodeField; RibField: typeof RibField; TaxIdField: typeof TaxIdField; OtpField: typeof OtpField; Select: typeof Select; FileUpload: typeof FileUpload; ErrorSummary: typeof ErrorSummary; Pagination: typeof Pagination; Search: typeof Search; Table: typeof Table; Accordion: typeof Accordion; RequestTracker: typeof RequestTracker; PaymentSummary: typeof PaymentSummary; MobileIdSignIn: typeof MobileIdSignIn } } }
