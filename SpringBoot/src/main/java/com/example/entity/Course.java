package com.example.entity;



public class Course {

    private Integer id;

    private String name;

    private String descr;

    private String teacherName;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescr() {
        return descr;
    }

    public void setDescr(String descr) {
        this.descr = descr;
    }

    public String getTeacherName() {
        return teacherName;
    }

    public void setTeacherName(String teacherName) {
        this.teacherName = teacherName;
    }

    public Course(Integer id, String name, String descr, String teacherName) {
        this.id = id;
        this.name = name;
        this.descr = descr;
        this.teacherName = teacherName;
    }

    public Course() {
    }
}
