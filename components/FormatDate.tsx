const FormatDate = (dateString: string): string => {
    const dateParts = dateString.split('-');
    const formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0].substring(2)}`;
    return formattedDate;
};

export default FormatDate;