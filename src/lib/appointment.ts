export type Appointment = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

export function whatsappAppointmentUrl(details: Appointment) {
  const message = `Hello The Men's Saloon!\n\nI would like to book an appointment.\n\nCustomer Name: ${details.name}\nWhatsApp Number: ${details.phone}\nSelected Service: ${details.service}\nPreferred Date: ${details.date}\nPreferred Time: ${details.time}\nAdditional Message: ${details.message || "None"}\n\nPlease confirm my appointment.`;
  return `https://wa.me/923333582960?text=${encodeURIComponent(message)}`;
}
