import type { QrType, FormData, ValidationErrors, UrlData, WifiData, VCardData, EmailData, SmsData, PlainTextData, PhoneData, GeoData, EventData } from '../types';
import UrlForm from './forms/UrlForm';
import WifiForm from './forms/WifiForm';
import VCardForm from './forms/VCardForm';
import EmailForm from './forms/EmailForm';
import SmsForm from './forms/SmsForm';
import PlainTextForm from './forms/PlainTextForm';
import PhoneForm from './forms/PhoneForm';
import GeoForm from './forms/GeoForm';
import EventForm from './forms/EventForm';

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
    case 'phone':
      return <PhoneForm data={data as PhoneData} errors={errors} onChange={onChange} />;
    case 'geo':
      return <GeoForm data={data as GeoData} errors={errors} onChange={onChange} />;
    case 'event':
      return <EventForm data={data as EventData} errors={errors} onChange={onChange} />;
  }
}
