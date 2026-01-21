import React, { useState } from 'react';
import { X, RefreshCw, Upload, Trash2 } from 'lucide-react';
import { Product, Category } from '../../types';
import api from '../../api/axios';
import { uploadPhoto } from '../../api/upload';
import { toast } from 'sonner';
import { Slider } from '../ui/slider';

const DEFAULT_STORAGE_LIFE_DAYS = 14;
const DEFAULT_AGE_RESTRICTION = 0;
const DEFAULT_PACKAGE_UNIT = 'шт';
const PACKAGE_UNITS = ['шт', 'л', 'кг'];

const parseNumberFromText = (value?: string) => {
  if (!value) return null;
  const match = value.match(/(\d+(?:[.,]\d+)?)/);
  if (!match) return null;
  const parsed = Number(match[1].replace(',', '.'));
  return Number.isFinite(parsed) ? Math.round(parsed) : null;
};

const parsePackageInfo = (info?: string) => {
  if (!info) {
    return { amount: '', unit: DEFAULT_PACKAGE_UNIT };
  }
  const match = info.trim().match(/^(\d+(?:[.,]\d+)?)\s*([^\s]+)?/);
  const amount = match?.[1] ?? '';
  const unit = match?.[2] ?? DEFAULT_PACKAGE_UNIT;
  return {
    amount,
    unit: PACKAGE_UNITS.includes(unit) ? unit : DEFAULT_PACKAGE_UNIT,
  };
};

const buildPackageInfo = (amount: string, unit: string) => {
  const normalizedAmount = amount.trim();
  if (!normalizedAmount) return '';
  return `${normalizedAmount} ${unit}`.trim();
};

interface BrandProductFormProps {
  product?: Product;
  categories: Category[];
  onSave: (product: Partial<Product>) => void;
  onCancel: () => void;
  onDelete?: () => void;
}

export function BrandProductForm({ product, categories, onSave, onCancel, onDelete }: BrandProductFormProps) {
  const initialStorageLifeDays = parseNumberFromText(product?.storageLife) ?? DEFAULT_STORAGE_LIFE_DAYS;
  const initialAgeRestriction = parseNumberFromText(product?.ageRestrictions) ?? DEFAULT_AGE_RESTRICTION;
  const initialPackageInfo = parsePackageInfo(product?.packageInfo);

  const [formData, setFormData] = useState<Partial<Product>>({
    name: product?.name || '',
    categoryId: product?.categoryId || '',
    sku: product?.sku || '',
    weight: product?.weight || '',
    volume: product?.volume || '',
    unitsPerBox: product?.unitsPerBox || 1,
    images: product?.images || [],
    unit: product?.unit || 'ml',
    packageInfo: product?.packageInfo || '',
    storageLife: product?.storageLife || `${initialStorageLifeDays} дней`,
    productionDate: product?.productionDate || '',
    allergens: product?.allergens || '',
    ageRestrictions: product?.ageRestrictions || `${initialAgeRestriction}+`,
  });

  const [packageAmount, setPackageAmount] = useState(initialPackageInfo.amount);
  const [packageUnit, setPackageUnit] = useState(initialPackageInfo.unit);
  const [storageLifeDays, setStorageLifeDays] = useState(initialStorageLifeDays);
  const [storageLifeInput, setStorageLifeInput] = useState(String(initialStorageLifeDays));
  const [ageRestrictionValue, setAgeRestrictionValue] = useState(initialAgeRestriction);
  const [autoGenerateSku, setAutoGenerateSku] = useState(!product);
  const [isSkuLoading, setIsSkuLoading] = useState(false);
  const [isImagesUploading, setIsImagesUploading] = useState(false);

  const fetchSku = async () => {
    const response = await api.get('/products/sku');
    const data = response.data;
    if (typeof data === 'string') return data;
    return data?.sku ?? data?.value ?? data?.code ?? '';
  };

  const handleAutoGenerateSku = async () => {
    try {
      setIsSkuLoading(true);
      const sku = await fetchSku();
      if (sku) {
        setFormData((prev) => ({ ...prev, sku }));
      }
    } catch (error) {
      console.error('Ошибка генерации артикула', error);
      toast.error('Не удалось сгенерировать артикул.');
    } finally {
      setIsSkuLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (autoGenerateSku && !formData.sku) {
      try {
        setIsSkuLoading(true);
        const sku = await fetchSku();
        const newData = { ...formData, sku };
        setFormData(newData);
        onSave(newData);
        return;
      } catch (error) {
        console.error('Ошибка генерации артикула', error);
        toast.error('Не удалось сгенерировать артикул.');
        return;
      } finally {
        setIsSkuLoading(false);
      }
    }
    onSave(formData);
  };

  const updateField = (field: keyof Product, value: string | number | string[] | undefined) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePackageAmountChange = (value: string) => {
    setPackageAmount(value);
    updateField('packageInfo', buildPackageInfo(value, packageUnit));
  };

  const handlePackageUnitChange = (value: string) => {
    setPackageUnit(value);
    updateField('packageInfo', buildPackageInfo(packageAmount, value));
  };

  const handleStorageLifeChange = (value: string) => {
    setStorageLifeInput(value);
    if (!value) return;
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return;
    const days = Math.max(1, Math.round(parsed));
    setStorageLifeDays(days);
    updateField('storageLife', `${days} дней`);
  };

  const handleStorageLifeBlur = () => {
    const parsed = Number(storageLifeInput);
    const days = Number.isFinite(parsed) ? Math.max(1, Math.round(parsed)) : DEFAULT_STORAGE_LIFE_DAYS;
    setStorageLifeDays(days);
    setStorageLifeInput(String(days));
    updateField('storageLife', `${days} дней`);
  };

  const handleAgeRestrictionChange = (value: number[]) => {
    const restriction = value[0] ?? DEFAULT_AGE_RESTRICTION;
    setAgeRestrictionValue(restriction);
    updateField('ageRestrictions', `${restriction}+`);
  };

  const handleImagesChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    setIsImagesUploading(true);
    try {
      const uploadedUrls = await Promise.all(
        files.map(async (file) => uploadPhoto(file))
      );
      const newImages = uploadedUrls.filter(Boolean) as string[];
      setFormData((prev) => ({
        ...prev,
        images: [...(prev.images ?? []), ...newImages],
      }));
    } catch (error) {
      console.error('Ошибка загрузки изображений', error);
      toast.error('Не удалось загрузить изображение.');
    } finally {
      setIsImagesUploading(false);
      event.target.value = '';
    }
  };

  const topLevelCategories = categories.filter((c) => !c.parentId);
  const getChildCategories = (parentId: string) =>
    categories.filter((c) => c.parentId === parentId);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50 p-0 md:p-4">
      <div className="bg-card rounded-t-2xl md:rounded-lg w-full md:max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between z-10 rounded-t-2xl md:rounded-t-lg">
          <h2 className="text-lg md:text-xl font-semibold">{product ? 'Редактирование товара' : 'Создание товара'}</h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-accent rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Название товара <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-base"
              placeholder="Введите название товара"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Категория <span className="text-destructive">*</span>
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => updateField('categoryId', e.target.value)}
              className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-base"
              required
            >
              <option value="">Выберите категорию</option>
              {topLevelCategories.map((category) => {
                const children = getChildCategories(category.id);
                return (
                  <optgroup key={category.id} label={category.name}>
                    <option value={category.id}>{category.name}</option>
                    {children.map((child) => (
                      <option key={child.id} value={child.id}>
                        {category.name} → {child.name}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Артикул <span className="text-destructive">*</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.sku}
                onChange={(e) => {
                  updateField('sku', e.target.value);
                  setAutoGenerateSku(false);
                }}
                className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring font-mono text-base"
                placeholder="BRD-0001"
                required
                disabled={autoGenerateSku}
              />
              <button
                type="button"
                onClick={() => {
                  if (autoGenerateSku) {
                    handleAutoGenerateSku();
                    return;
                  }
                  setAutoGenerateSku(true);
                  handleAutoGenerateSku();
                }}
                disabled={isSkuLoading}
                className={`px-4 py-3 border rounded-lg transition-colors flex items-center gap-2 min-h-[48px] ${autoGenerateSku
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-border hover:bg-accent'
                  } ${isSkuLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <RefreshCw className={`w-5 h-5 ${isSkuLoading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Авто</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Упаковка <span className="text-destructive">*</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={packageAmount}
                  onChange={(e) => handlePackageAmountChange(e.target.value)}
                  className="flex-1 px-1 w-35 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-base"
                  placeholder="например, 200"
                  min="0"
                  step="0.01"
                  required
                />
                <select
                  value={packageUnit}
                  onChange={(e) => handlePackageUnitChange(e.target.value)}
                  className="w-20 px-3 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-base"
                  required
                >
                  {PACKAGE_UNITS.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:pl-4">
              <label className="block text-sm font-medium mb-2">
                Срок хранения <span className="text-destructive">*</span>
              </label>
              <div className="relative max-w-[250px]">
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={storageLifeInput}
                  onChange={(e) => handleStorageLifeChange(e.target.value.replace(/[^\d]/g, ''))}
                  onBlur={handleStorageLifeBlur}
                  className="w-full px-4 py-3 pr-14 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-base"
                  placeholder="например, 14"
                  required
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  дней
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Дата изготовления <span className="text-destructive">*</span>
              </label>
              <input
                type="date"
                value={formData.productionDate ? String(formData.productionDate).slice(0, 10) : ''}
                onChange={(e) => updateField('productionDate', e.target.value)}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-base"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Аллергены</label>
              <textarea
                value={typeof formData.allergens === 'string' ? formData.allergens : (formData.allergens ?? '').toString()}
                onChange={(e) => updateField('allergens', e.target.value)}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                placeholder="например, молоко, лактоза, орехи"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Возрастные ограничения</label>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span>0+</span>
                <span>{ageRestrictionValue}+</span>
                <span>18+</span>
              </div>
              <Slider
                value={[ageRestrictionValue]}
                onValueChange={handleAgeRestrictionChange}
                min={0}
                max={18}
                step={1}
                className="py-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Изображения товара</label>
            <div className="space-y-2">
              {formData.images && formData.images.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {formData.images.map((image, index) => (
                    <div key={index} className="relative group aspect-square bg-muted rounded-lg border border-border overflow-hidden">
                      <img src={image} alt={`Товар ${index + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          const newImages = formData.images?.filter((_, i) => i !== index) || [];
                          updateField('images', newImages);
                        }}
                        className="absolute top-1 right-1 p-2 bg-destructive text-destructive-foreground rounded-lg opacity-0 group-hover:opacity-100 transition-opacity min-h-[36px] min-w-[36px]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <label className={`border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors cursor-pointer block ${isImagesUploading ? 'opacity-60 cursor-not-allowed' : 'hover:border-primary/50'
                }`}>
                <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-1">
                  {isImagesUploading ? 'Загрузка изображений...' : 'Нажмите для загрузки изображений товара'}
                </p>
                <p className="text-xs text-muted-foreground">PNG, JPG до 5 МБ (можно несколько)</p>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  multiple
                  className="hidden"
                  onChange={handleImagesChange}
                  disabled={isImagesUploading}
                />
              </label>
            </div>
          </div>

          <div className="sticky bottom-0 bg-card pt-4 pb-2 -mx-4 md:-mx-6 px-4 md:px-6 border-t border-border mt-6">
            <div className="flex flex-col-reverse sm:flex-row gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-3 border border-border rounded-lg hover:bg-accent transition-colors min-h-[48px] font-medium"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity font-medium min-h-[48px] shadow-sm"
              >
                {product ? 'Сохранить изменения' : 'Создать товар'}
              </button>
              {product && onDelete && (
                <button
                  type="button"
                  onClick={onDelete}
                  className="flex-1 border border-destructive text-destructive py-3 rounded-lg hover:bg-destructive/10 transition-colors min-h-[48px] font-medium sm:order-first"
                >
                  Удалить
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}