package com.examly.springapp.service;

import com.examly.springapp.dto.NotificationDTO;
import com.examly.springapp.entity.Notification;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.NotificationRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private UserRepository userRepository;

    public NotificationDTO createNotification(NotificationDTO dto) {
        Notification notification = new Notification();
        notification.setSubject(dto.getSubject());
        notification.setContent(dto.getContent());
        notification.setSent(dto.isSent());
        notification.setSms(dto.isSms());
        notification.setSentAt(dto.getSentAt());

        User user = userRepository.findById(dto.getUserId()).orElse(null);
        notification.setUser(user);

        Notification saved = notificationRepository.save(notification);
        dto.setId(saved.getId());
        return dto;
    }

    public List<NotificationDTO> getAllNotifications() {
        return notificationRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public List<NotificationDTO> getNotificationsByUser(Long userId) {
        return notificationRepository.findByUserId(userId).stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public NotificationDTO getNotificationById(Long id) {
        Notification n = notificationRepository.findById(id).orElse(null);
        return n != null ? convertToDTO(n) : null;
    }

    public void deleteNotification(Long id) {
        notificationRepository.deleteById(id);
    }

    private NotificationDTO convertToDTO(Notification notification) {
        NotificationDTO dto = new NotificationDTO();
        dto.setId(notification.getId());
        dto.setUserId(notification.getUser().getId());
        dto.setSubject(notification.getSubject());
        dto.setContent(notification.getContent());
        dto.setSent(notification.isSent());
        dto.setSms(notification.isSms());
        dto.setSentAt(notification.getSentAt());
        return dto;
    }
}
