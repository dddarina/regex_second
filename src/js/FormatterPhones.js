export class FormatterPhones {
    formatPhone(phone) {
        if (!phone || typeof phone !== 'string') {
            return null;
        }
        
        const digits = phone.replace(/\D/g, '');
        
        if (digits.length === 0) {
            return null;
        }

        if (digits.startsWith('8') && digits.length === 11) {
            return '+7' + digits.slice(1);
        } else if (digits.startsWith('7') && digits.length === 11) {
            return '+' + digits;
        } else {
            return '+' + digits;
        }
    }
}