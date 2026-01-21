import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowLeft, Upload, Store } from 'lucide-react';
import { StoreProfile } from '../../types';

interface StoreRegistrationProps {
  onComplete: (profile: StoreProfile) => void;
  onBack: () => void;
}

export function StoreRegistration({ onComplete, onBack }: StoreRegistrationProps) {
  const [formData, setFormData] = useState<StoreProfile>({
    firstName: '',
    lastName: '',
    password: '',
    storeName: '',
    address: '',
    city: '',
    country: '',
    phone: '',
    email: '',
    description: '',
    locationLink: '',
    logoFile: null,
    logoUrl: undefined,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  const updateField = (field: keyof StoreProfile, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setFormData((prev) => ({ ...prev, logoFile: file }));
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Назад
        </button>

        <div className="bg-card border border-border rounded-lg shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Store className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Регистрация магазина</h1>
              <p className="text-sm text-muted-foreground">Введите данные вашего магазина</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1.5">
                  Имя <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Имя"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1.5">
                  Фамилия <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Фамилия"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1.5">
                  Пароль <span className="text-destructive">*</span>
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Введите пароль"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1.5">
                  Название магазина <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.storeName}
                  onChange={(e) => updateField('storeName', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Введите название магазина"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1.5">
                  Адрес <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Улица, дом"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1.5">
                  Город <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Город"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1.5">
                  Страна <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => updateField('country', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Страна"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1.5">
                  Телефон <span className="text-destructive">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="+7 (900) 123-45-67"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1.5">
                  Email <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="store@example.com"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1.5">
                  Описание (опционально)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Краткое описание магазина"
                  rows={3}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1.5">
                  Локация (ссылка в 2ГИС) <span className="text-destructive">*</span>
                </label>
                <input
                  type="url"
                  value={formData.locationLink}
                  onChange={(e) => updateField('locationLink', e.target.value)}
                  className="w-full px-3 py-2 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="https://2gis.kz/astana/geo/9570784901748102/71.411775,51.123502"
                  pattern="https://2gis\\.kz/[a-z-]+/geo/\\d+/-?\\d+(?:\\.\\d+)?,-?\\d+(?:\\.\\d+)?"
                  title="Ссылка должна быть в формате https://2gis.kz/astana/geo/9570784901748102/71.411775,51.123502"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1.5">Логотип магазина (необязательно)</label>
                <label className="border-2 border-dashed border-border rounded-md p-6 text-center hover:border-primary/50 transition-colors cursor-pointer block">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Нажмите для загрузки или перетащите файл
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG до 2 МБ</p>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={handleLogoChange}
                  />
                </label>
                {formData.logoFile && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Файл: {formData.logoFile.name}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 px-4 py-2.5 border border-border rounded-md hover:bg-accent transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-md hover:opacity-90 transition-opacity font-medium"
              >
                Завершить регистрацию
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}