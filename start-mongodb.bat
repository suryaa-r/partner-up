@echo off
title MongoDB for Partner Up
color 0A

echo Starting MongoDB for Partner Up...

REM Create data directory
if not exist "mongodb-data" mkdir mongodb-data

REM Start MongoDB with local data directory
mongodb\mongodb-win32-x86_64-windows-7.0.5\bin\mongod.exe --dbpath mongodb-data --port 27017

pause