export interface FormData {
  nome: string;
  descricao: string;
}

export interface ItemFormProps {
  formData: FormData;
  isLoading: boolean;
  formTitulo: string;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onFormSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}


