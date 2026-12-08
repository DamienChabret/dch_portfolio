namespace api.Exceptions;

public class ExceptionItemNotFound(string message = "Item not found") : Exception(message) { }