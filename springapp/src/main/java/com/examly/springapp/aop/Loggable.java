// src/main/java/com/foodtruck/aop/Loggable.java
package com.examly.springapp.aop;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Loggable {
    String action(); // e.g., "SUBMIT_APPLICATION", "ASSIGN_REVIEWER"
}