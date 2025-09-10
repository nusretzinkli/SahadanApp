namespace Sahadan.Core.DTOs
{
    public class CustomResponse<T>
    {
        public bool Success { get; set; }
        public string Message { get; set; }
        public int StatusCode { get; set; }
        public T? Data { get; set; }

        public static CustomResponse<T> SuccessResponse(T data, int statusCode = 200)
        {
            return new CustomResponse<T>
            {
                Success = true,
                Message = string.Empty,
                StatusCode = statusCode,
                Data = data
            };
        }

        public static CustomResponse<T> Fail(string message, int statusCode = 400)
        {
            return new CustomResponse<T>
            {
                Success = false,
                Message = message,
                StatusCode = statusCode,
                Data = default
            };
        }

        public static CustomResponse<T> FailWithData(T data, string message = "", int statusCode = 400)
        {
            return new CustomResponse<T>
            {
                Success = false,
                Message = message,
                StatusCode = statusCode,
                Data = data
            };
        }
    }
}
