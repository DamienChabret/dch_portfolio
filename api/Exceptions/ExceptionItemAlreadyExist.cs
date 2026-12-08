namespace api.Exceptions;

public class ExceptionItemAlreadyExist(string message = "Item already exist") : Exception(message) { }