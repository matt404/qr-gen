import type { QrType, FormData, ValidationErrors, UrlData, WifiData, VCardData, EmailData, SmsData, PlainTextData } from '../types';
import UrlForm from './forms/UrlForm';
import WifiForm from './forms/WifiForm';
import VCardForm from './forms/VCardForm';
import EmailForm from './forms/EmailForm';
import SmsForm from './forms/SmsForm';
import PlainTextForm from './forms/PlainTextForm';

interface InputFormProps {
  selectedType: QrType;
  data: FormData;
  errors: ValidationErrors;
  onChange: (data: FormData) => void;
}

export default function InputForm({ selectedType, data, errors, onChange }: InputFormProps) {
  switch (selectedType) {
    case 'url':
      return <UrlForm data={data as UrlData} errors={errors} onChange={onChange} />;
    case 'wifi':
      return <WifiForm data={data as WifiData} errors={errors} onChange={onChange} />;
    case 'vcard':
      return <VCardForm data={data as VCardData} errors={errors} onChange={onChange} />;
    case 'email':
      return <EmailForm data={data as EmailData} errors={errors} onChange={onChange} />;
    case 'sms':
      return <SmsForm data={data as SmsData} errors={errors} onChange={onChange} />;
    case 'text':
      return <PlainTextForm data={data as PlainTextData} errors={errors} onChange={onChange} />;
  }
}
