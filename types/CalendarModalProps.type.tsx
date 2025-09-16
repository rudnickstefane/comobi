export type CalendarModalProps = {
    visible: boolean;
    selectedDate: string;
    onClose: () => void;
    onConfirm: () => void;
    onSelectDate: (date: string) => void;
    calendarType: 'ida' | 'volta';
    selectedIdaDate?: string | null;
};